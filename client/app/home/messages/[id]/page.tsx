"use client";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { BsTelephone } from "react-icons/bs";
import { CiVideoOn } from "react-icons/ci";
import { IoInformationCircleOutline, IoMic } from "react-icons/io5";
import { FiSmile } from "react-icons/fi";
import { IoMicOutline } from "react-icons/io5";
import { SlPicture } from "react-icons/sl";
import { LuSticker } from "react-icons/lu";
import { use, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import axios from "axios";

type ConversationProps = {
    params: Promise<{ id: string }>
}

export default function Conversation({ params }: ConversationProps) {
    const { id } = use(params);
    const [loggedUser, setLoggedUser] = useState<any>(null);
    const [conversation, setConversation] = useState<any>(null);
    const [receiver, setReceiver] = useState<any>(null);
    const [messages, setMessages] = useState<any>(null);
    const [hidden, setHidden] = useState<boolean>(true);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const scrollContainerRef = useRef<HTMLDivElement | null>(null);
    const ws = useRef<WebSocket | null>(null);

    const scrollToBottom = useCallback(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
        }
    }, [])

    useLayoutEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    useEffect(() => {
        const token = localStorage.getItem("access_token");

        axios.get("http://127.0.0.1:8000/api/auth/me", {
            headers: { Authorization: `Bearer ${token}` },
        }).then((res) => {
            setLoggedUser(res.data);
        }).catch(() => console.log("Something went wrong."));

        axios.get(`http://127.0.0.1:8000/api/chat/conversations/${id}/detail`, {
            headers: { Authorization: `Bearer ${token}` },
        }).then((res) => {
            setConversation(res.data);
        }).catch(() => console.log("Something went wrong."));

        axios.get(`http://127.0.0.1:8000/api/chat/conversations/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        }).then((res) => {
            setMessages(res.data);
        }).catch(() => console.log("Something went wrong."));

    }, [id]);

    useEffect(() => {
        if (loggedUser && conversation) {
            const other = conversation.participants.find(
                (p: any) => p.id !== loggedUser.id
            );
            setReceiver(other);
        }
    }, [loggedUser, conversation]);

    // WebSocket: Connect & Listen
    useEffect(() => {
        if (!loggedUser) return;

        if (ws.current) {
            ws.current.close();
        }

        const token = localStorage.getItem("access_token");

        ws.current = new WebSocket(`ws://127.0.0.1:8000/ws/chat/${id}/?token=${token}`);

        ws.current.onopen = () => {
            console.log("WebSocket Connected.");
        }

        ws.current.onmessage = (event) => {
            const data = JSON.parse(event.data);

            setMessages((prev: any) => [...prev, {
                sender: { id: data.sender_id },
                content: data.message,
                createdAt: data.createdAt
            }]);
        }

        ws.current.onclose = () => {
            console.log("WebSocket Disconnected.");
        }

        return () => {
            ws.current?.close();
        }
    }, [loggedUser])

    const { register, handleSubmit, watch, reset } = useForm<FieldValues>({
        defaultValues: {
            content: ""
        }
    });

    const onSubmit: SubmitHandler<FieldValues> = (data: any) => {
        if (ws.current && data.content.trim() !== "") {
            ws.current.send(JSON.stringify({ message: data.content }));
            reset();
        }
    }

    useEffect(() => {
        watch("content").length > 0 ? setHidden(false) : setHidden(true);
    }, [watch("content")]);

    if (!receiver) return <div>Loading...</div>

    const { username, fullname, profile_picture } = receiver;

    return (
        <div className="flex flex-col h-full w-full overflow-hidden">
            <div className=" flex-none w-full flex items-center justify-between border-b p-4">
                <div className="flex items-center justify-center gap-x-3">
                    <Avatar className="w-12 h-12">
                        <AvatarImage src={`/${profile_picture}`} className="w-12 h-12" />
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="font-semibold text-lg">{username}</span>
                        <span className="text-sm">{fullname}</span>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-x-2">
                    <BsTelephone className="size-5" />
                    <CiVideoOn className="size-7" />
                    <IoInformationCircleOutline className="size-7" />
                </div>
            </div>

            {
                messages.length > 0 ? (
                    <div className="flex-1 overflow-y-auto flex flex-col gap-y-2 mt-6 p-4" ref={scrollContainerRef}>
                        {
                            messages.map((message: any, i: number) => (
                                <div key={i} className={cn(
                                    message.sender.id === loggedUser.id ? "text-right my-2" : "text-left my-2"
                                )}>
                                    <span className={cn(
                                        "py-2 px-3 rounded-full font-medium text-sm",
                                        message.sender.id === loggedUser.id ? "bg-[#0095f6] text-white" : "bg-[#DBDBDB]"
                                    )}>
                                        {message.content}
                                    </span>
                                </div>
                            ))
                        }
                        <div ref={messagesEndRef} />
                    </div>
                ) : (
                    <div className="flex-1 overflow-y-auto flex flex-col items-center gap-y-2 mt-6">
                        <Avatar className="w-20 h-20">
                            <AvatarImage src={`/${profile_picture}`} className="w-20 h-20" />
                        </Avatar>
                        <div className="flex flex-col items-center justify-center">
                            <span className="font-semibold text-xl">{username}</span>
                            <span className="text-sm">{fullname}</span>
                        </div>
                        <Link href={`/home/profile/${username}`} className="bg-[#EFEFEF] hover:bg-[#DBDBDB] cursor-pointer px-3 py-2 rounded-lg text-sm font-semibold">
                            View Profile
                        </Link>
                    </div>
                )
            }


            <div className="flex-none border flex items-center border-black/75 rounded-full m-4 p-3 gap-x-2">
                <FiSmile className="size-7" />
                <form onSubmit={handleSubmit(onSubmit)} className="flex items-center flex-1">
                    <input {...register("content")} name="content" type="text" className="w-full outline-none" placeholder="Message" />
                    {
                        hidden ? (
                            <div className="flex items-center gap-x-2">
                                <IoMicOutline className="size-6" />
                                <SlPicture className="size-6" />
                                <LuSticker className="size-6" />
                            </div>
                        ) : (
                            <Button variant="second" type="submit" className="h-[20px]">
                                Send
                            </Button>
                        )
                    }
                </form>
            </div>
        </div>
    );
}