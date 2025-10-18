import { cn } from "@/lib/utils";
import { HiOutlinePencilSquare } from "react-icons/hi2";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

type MessagesSidebarProps = {
    userMessages: Array<Object>;
    loggedUser: {
        id: number;
        username: string;
    }
}

export default function MessagesSidebar({ userMessages, loggedUser }: MessagesSidebarProps) {
    return (
        <div className="w-auto md:w-[400px] h-full border-r border-gray-200 flex flex-col">
            <div className="flex items-center justify-center m-5">
                <div className="w-full md:block hidden">
                    <span className="font-semibold text-xl">{loggedUser.username}</span>
                </div>
                <HiOutlinePencilSquare className="size-6" />
            </div>
            <div className="w-full m-5 md:block hidden">
                <div className="w-[74px] flex flex-col items-center justify-center">
                    <Avatar className="w-[74px] h-[74px]">
                        <AvatarImage src="/user.jfif" className="w-[74px] h-[74px] bg-gradient-to-br" />
                    </Avatar>
                    <span className="text-xs text-center text-[#737373]">
                        Your note
                    </span>
                </div>
            </div>
            <div className="m-5 md:block hidden">
                <div className="flex items-center justify-between">
                    <span className="font-bold">Messages</span>
                    <span className="font-semibold text-sm text-[#737373]">Requests</span>
                </div>
            </div>
            <div className={cn(
                "flex-1 flex",
                userMessages.length > 0 ? "items-start justify-start" : "items-center justify-center"
            )}>
                {
                    userMessages.length > 0 ? (
                        <div className="w-full">
                            {
                                userMessages.map((userMessage: any, i: number) => (
                                    <Link href={`/home/messages/${userMessage.id}`} key={i} className="w-full flex items-center hover:bg-[#EFEFEF] px-4 py-3">
                                        <div>
                                            {
                                                userMessage.participants.map((participant: any, i: number) => (
                                                    <div className="flex items-center gap-x-2" key={i}>
                                                        {
                                                            participant.id !== loggedUser.id && (
                                                                <>
                                                                    <Avatar className="w-[50px] h-[50px]">
                                                                        <AvatarImage src={`/${participant.profile_picture}`} className="w-[50px] h-[50px] bg-gradient-to-br" />
                                                                    </Avatar>
                                                                    <div className="md:flex flex-col hidden">
                                                                        <span className="text-sm">{participant.username}</span>
                                                                        <span className="text-xs">{participant.fullname}</span>
                                                                    </div>
                                                                </>
                                                            )
                                                        }
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </Link>
                                ))
                            }
                        </div>
                    ) : (
                        <div className="text-sm text-[#737373]">
                            No messages found.
                        </div>
                    )
                }
            </div>
        </div>
    );
}