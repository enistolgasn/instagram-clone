"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { AiOutlineTable } from "react-icons/ai";
import { RiBookmarkLine } from "react-icons/ri";
import { BsCameraReels } from "react-icons/bs";
import { TbUserSquare } from "react-icons/tb";
import PostTagged from "./PostTagged";
import ProfilePosts from "./ProfilePosts";
import ProfileSaved from "./ProfileSaved";
import UserPosts from "./UserPosts";
import { PiCameraLight } from "react-icons/pi";

type LoggedUserType = {
    id: string;
    profile_picture: string;
    username: string;
}

type ProfileMenuProps = {
    user_posts: Array<Object>;
    isOwnProfile: boolean;
    loggedUser: LoggedUserType;
}

export default function ProfileMenu({ user_posts, isOwnProfile, loggedUser }: ProfileMenuProps) {
    const [posts, setPosts] = useState(true);
    const [saved, setSaved] = useState(false);
    const [tagged, setTagged] = useState(false);

    return (
        <div className="w-full flex flex-col items-center mt-8">
            <div className="w-full max-w-[935px]">
                <div className="flex items-center justify-center gap-x-8 mt-4 border-t border-[#dbdbdb]">
                    <div
                        className={cn(
                            "flex items-center justify-center gap-x-2 p-5 cursor-pointer",
                            posts && "border-t border-black"
                        )}
                        onClick={() => {
                            setPosts(true);
                            setSaved(false);
                            setTagged(false);
                        }}
                    >
                        <AiOutlineTable />
                        <span className="text-xs font-semibold sm:block hidden">POSTS</span>
                    </div>
                    <div
                        className={cn(
                            "flex items-center justify-center gap-x-2 p-5 cursor-pointer",
                            saved && "border-t border-black"
                        )}
                        onClick={() => {
                            setPosts(false);
                            setSaved(true);
                            setTagged(false);
                        }}
                    >
                        {
                            isOwnProfile ? (
                                <>
                                    <RiBookmarkLine />
                                    <span className="text-xs font-semibold sm:block hidden">SAVED</span>
                                </>
                            ) : (
                                <>
                                    <BsCameraReels />
                                    <span className="text-xs font-semibold sm:block hidden">REELS</span>
                                </>
                            )
                        }
                    </div>
                    <div
                        className={cn(
                            "flex items-center justify-center gap-x-2 p-5 cursor-pointer",
                            tagged && "border-t border-black"
                        )}
                        onClick={() => {
                            setPosts(false);
                            setSaved(false);
                            setTagged(true);
                        }}
                    >
                        <TbUserSquare />
                        <span className="text-xs font-semibold sm:block hidden">TAGGED</span>
                    </div>
                </div>
            </div>
            <div className="w-full max-w-[935px] h-auto">
                {
                    posts && (
                        <div className="w-full h-full flex flex-col items-center">
                            {
                                user_posts.length > 0 ? (
                                    <div className="w-full h-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
                                        {
                                            user_posts.map((post, i) => (
                                                <UserPosts key={i} post={post} isOwnProfile={isOwnProfile} loggedUser={loggedUser} />
                                            ))
                                        }
                                    </div>
                                ) : (
                                    <>
                                        {
                                            isOwnProfile ? (
                                                <div className="flex items-center gap-x-2 min-h-[380px]">
                                                    <ProfilePosts
                                                        title="Share Photos"
                                                        text="When you share photos, they will appear on your profile."
                                                        buttonText="Share your first photo"
                                                    />
                                                    <ProfilePosts
                                                        title="Add Profile Photo"
                                                        text="Add a profile photo so your friends know it's you."
                                                        buttonText="Add profile photo"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="flex flex-col items-center justify-center w-full gap-y-3 mt-5">
                                                    <div className="border border-black rounded-full">
                                                        <div className="p-2">
                                                            <PiCameraLight className="size-12" />
                                                        </div>
                                                    </div>
                                                    <span className="text-3xl font-bold">No Posts Yet</span>
                                                </div>
                                            )
                                        }
                                    </>
                                )
                            }
                        </div>
                    )
                }
                {
                    saved && (
                        <ProfileSaved />
                    )
                }
                {
                    tagged && (
                        <PostTagged isOwnProfile={isOwnProfile} />
                    )
                }
            </div>
        </div>
    );
}