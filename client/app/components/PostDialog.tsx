"use client";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { HiDotsHorizontal } from "react-icons/hi";
import { IoChatbubbleOutline, IoPaperPlaneOutline } from "react-icons/io5";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { RiBookmarkLine } from "react-icons/ri";
import { CgSmile } from "react-icons/cg";
import { IconType } from "react-icons";
import { cn } from "@/lib/utils";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import Image from "next/image";
import Comments from "./Comments";
import axios from "axios";

type LoggedUserType = {
    id: string;
    profile_picture: string;
    username: string;
}

type PostDialogProps = {
    userImage: string;
    username: String;
    comments: Array<Object>;
    comments_count: number;
    isLiked: boolean;
    postId: string;
    toggleLike: (postId: string) => void;
    icon?: IconType;
    loggedUser: LoggedUserType;
}

export default function PostDialog({ userImage, username, comments, comments_count, isLiked, postId, toggleLike, icon: Icon, loggedUser }: PostDialogProps) {
    const [hidden, setHidden] = useState(true);

    const { register, handleSubmit, watch } = useForm<FieldValues>({
        defaultValues: {
            content: "",
            post: postId
        }
    });

    const onSubmit: SubmitHandler<FieldValues> = (data: any) => {
        const token = localStorage.getItem("access_token");

        axios.post("http://127.0.0.1:8000/api/comments/comment", data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            if (res.status === 201) {
                console.log("Comment send.");
            }
        }).catch(err => console.log(err));
    }

    useEffect(() => {
        watch("content").length > 0 ? setHidden(false) : (setHidden(true));
    }, [watch("content")]);

    return (
        <Dialog>
            <DialogTrigger className="cursor-pointer">
                {
                    Icon ? (
                        <Icon className="size-7 hover:opacity-50 duration-200" />
                    ) : (
                        <>
                            {
                                comments_count > 0 && (
                                    <span className="text-sm font-semibold">
                                        View all {String(comments_count)} comments
                                    </span>
                                )
                            }
                        </>
                    )
                }
            </DialogTrigger>
            <DialogContent className="w-full min-w-[1000px] h-full max-h-[920px] items-center justify-center rounded-none p-0 bg-white z-[9999]">
                <DialogTitle></DialogTitle>
                <div className="flex justify-center w-[1000px] max-w-[1000px]">
                    <div className="w-full max-w-[510px]">
                        <Image width={905} height={510} src="/wallpaper1.jpg" alt="Post Image" className="h-[905px] w-[510px]" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <div className="flex items-center justify-between border-b gap-x-2 p-4">
                            <div className="flex items-center gap-x-2">
                                <Avatar className="w-8 h-8">
                                    <AvatarImage src={`/${userImage}`} className="w-8 h-8" />
                                </Avatar>
                                <span className="font-semibold">{username}</span>
                            </div>
                            <HiDotsHorizontal className="size-5" />
                        </div>
                        <div className="w-full flex flex-col flex-1 max-h-[710px] overflow-y-auto">
                            {
                                comments.map((comment: any, i) => (
                                    <Comments comments_count={comments_count} comment={comment} key={i} loggedUser={loggedUser} />
                                ))
                            }
                        </div>
                        <div className="flex flex-col justify-end mt-auto">
                            <div className="flex items-center justify-between border-t border-b p-4">
                                <div className="flex items-center gap-x-2">
                                    <Button variant="postFooterButtons" size="pNone" onClick={() => toggleLike(postId)}>
                                        {
                                            isLiked ? (
                                                <AiFillHeart className="size-7 text-rose-700" />
                                            ) : (
                                                <AiOutlineHeart className="size-7" />
                                            )
                                        }
                                    </Button>
                                    <IoChatbubbleOutline className="size-7" />
                                    <Button variant="postFooterButtons" size="pNone">
                                        <IoPaperPlaneOutline className="size-7" />
                                    </Button>
                                </div>
                                <Button variant="postFooterButtons" size="pNone">
                                    <RiBookmarkLine className="size-7" />
                                </Button>
                            </div>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="flex justify-between mb-4 p-4">
                                    <textarea
                                        {...register("content")}
                                        className="w-full h-[20px] placeholder:text-sm text-sm leading-[20px] outline-none resize-none"
                                        placeholder="Add a comment..."
                                        name="content"
                                    />
                                    <Button type="submit" variant="second" className={cn(
                                        "py-0 px-2 h-[20px]",
                                        hidden ? "hidden" : "block"
                                    )}>
                                        Post
                                    </Button>
                                    <Button variant="smileIcon" size="pNone">
                                        <CgSmile />
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}