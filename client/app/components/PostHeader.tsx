import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { LuDot } from "react-icons/lu";
import { MdVerified } from "react-icons/md";
import { RxDotsHorizontal } from "react-icons/rx";
import Link from "next/link";
import ProfileHeaderButtonDialog from "./ProfileHeaderButtonDialog";

type PostHeaderProps = {
    username: string;
    userImage: string;
    createdAt: string;
}

export default function PostHeader({ username, userImage, createdAt }: PostHeaderProps) {
    const timeSincePost = (postTimeString: string) => {
        const postDate = new Date(postTimeString);
        const now = new Date();
        const seconds = Math.floor((now.getTime() - postDate.getTime()) / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const weeks = Math.floor(days / 7);

        if (seconds < 60) return `${seconds}s`
        if (minutes < 60) return `${minutes}m`
        if (hours < 24) return `${hours}h`
        if (days < 7) return `${days}d`
        if (days < 30) return `${weeks}w`

        return postDate.toLocaleDateString('en-US', {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    return (
        <div className="flex items-center justify-between pb-3">
            <div className="flex items-center justify-center">
                <div className="mr-3">
                    <Avatar className="w-8 h-8">
                        <AvatarImage src={`/${userImage}`} className="w-8 h-8" />
                    </Avatar>
                </div>
                <div className="flex items-center justify-center">
                    <Link href={`/home/profile/${username}`}>
                        <span className="font-semibold text-sm mr-1">{username}</span>
                    </Link>
                    <MdVerified className="text-[#0095F6]" />
                    <LuDot className="text-[#737373]" />
                    <span className="text-[#737373]">{timeSincePost(createdAt)}</span>
                </div>
            </div>
            <div>
                <Dialog>
                    <DialogTrigger>
                        <RxDotsHorizontal className="size-5.5 active:opacity-50 cursor-pointer p-0" />
                    </DialogTrigger>
                    <DialogContent className="[&>button]:hidden p-0">
                        <DialogHeader>
                            {/* <VisuallyHidden> */}
                            <DialogTitle />
                            <DialogDescription />
                            {/* </VisuallyHidden> */}
                            <ProfileHeaderButtonDialog
                                text="Report"
                                type="destructive"
                            />
                            <ProfileHeaderButtonDialog
                                text="Unfollow"
                                type="destructive"
                            />
                            <ProfileHeaderButtonDialog
                                text="Remove from favorites"
                                type="default"
                            />
                            <ProfileHeaderButtonDialog
                                text="Go to post"
                                type="default"
                            />
                            <ProfileHeaderButtonDialog
                                text="Share to..."
                                type="default"
                            />
                            <ProfileHeaderButtonDialog
                                text="Copy link"
                                type="default"
                            />
                            <ProfileHeaderButtonDialog
                                text="Embed"
                                type="default"
                            />
                            <ProfileHeaderButtonDialog
                                text="About this account"
                                type="default"
                            />
                            <ProfileHeaderButtonDialog
                                text="Cancel"
                                type="default"
                            />
                        </DialogHeader>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}