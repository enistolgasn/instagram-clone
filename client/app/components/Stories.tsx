import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { FaPause } from "react-icons/fa";
import Image from "next/image";

type StoriesProps = {
    story: any;
    onClick: () => void;
}

export default function Stories({ story, onClick }: StoriesProps) {
    const { user, stories } = story;

    const hasUnviewed = stories.some((s: any) => !s.is_viewed);

    return (
        <div className="flex flex-col items-center mt-5 cursor-pointer" onClick={onClick}>
            <div className={cn(
                "relative w-[52px] h-[52px] p-1 rounded-full bg-gradient-to-tr",
                hasUnviewed ? "from-yellow-400 via-pink-500 to-purple-600" : "bg-gray-400"
            )}>
                <Avatar className="w-12 h-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <AvatarImage src={user.profile_picture} className="w-12 h-12" />
                </Avatar>
            </div>
            <span className="text-sm mt-1">{user.username}</span>
        </div>
    );
}