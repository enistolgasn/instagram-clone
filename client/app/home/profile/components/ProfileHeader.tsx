import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { DialogTrigger } from "@radix-ui/react-dialog";
import { useState } from "react";
import { Loader } from "lucide-react";
import { FaCamera } from "react-icons/fa6";
import { GoPlus } from "react-icons/go";
import { IoSettingsOutline } from "react-icons/io5";
import { PiUserCirclePlusLight } from "react-icons/pi";
import { HiDotsHorizontal } from "react-icons/hi";
import Link from "next/link";
import axios from "axios";

type UserPreview = {
    profile_picture: string;
    username: string;
    fullname: string;
}

type User = {
    id: number;
    username: string;
    email: string;
    fullname: string;
    followers_count: Number;
    following_count: Number;
    posts_count: Number;
    user_followings: Array<UserPreview>;
    user_followers: Array<UserPreview>;
    profile_picture: string;
    bio: string;
}

type ProfileHeaderProps = {
    user: User;
    isOwnProfile: boolean;
    followStatus: "none" | "pending" | "following";
    isPrivate: boolean;
    onRefreshProfile: () => void;
}

export default function ProfileHeader({ user, isOwnProfile, followStatus, isPrivate, onRefreshProfile }: ProfileHeaderProps) {
    const [localFollowStatus, setLocalFollowStatus] = useState(followStatus);
    const [loading, setLoading] = useState(false);
    const { id, username, fullname, followers_count, following_count, posts_count, user_followings, user_followers, profile_picture, bio } = user;


    console.log(localFollowStatus);

    const handleFollow = (username: string) => {
        const token = localStorage.getItem("access_token");
        setLoading(true);

        axios.post(`http://127.0.0.1:8000/api/follows/toggle_follow/${username}`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            const data = res.data;

            console.log(data);

            if (data.follow_status === "following") {
                setLocalFollowStatus("following");
            } else if (data.follow_status === "pending") {
                setLocalFollowStatus("pending");
            } else if (data.follow_status === "none") {
                setLocalFollowStatus("none");
            } else {
                setLocalFollowStatus("none");
            }

            onRefreshProfile();
        }).catch(err => console.log(err)).finally(() => {
            setTimeout(() => {
                setLoading(false);
            }, 1000);
        });
    }

    const handleMessages = async () => {
        const token = localStorage.getItem("access_token");

        try {
            const response = await axios.post("http://127.0.0.1:8000/api/chat/conversations", {
                user_id: id
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then(res => {
                if (res.status === 200) {
                    const conversationId = res.data.id;
                    window.location.href = `/home/messages/${conversationId}`
                }
            }).catch(err => console.log(err));
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="w-full max-w-[935px] flex flex-col items-start justify-start mt-4 sm:p-0 p-1">
            <div className="w-full flex justify-between gap-x-3">
                <div className="sm:w-[200px] w-[100px] relative">
                    <Avatar className="sm:w-[150px] sm:h-[150px] w-[80px] h-[80px]">
                        <AvatarImage src={`/${profile_picture}`} className="sm:w-[150px] sm:h-[150px] w-[80px] h-[80px] bg-gradient-to-br" />
                        {
                            profile_picture === "user.jfif" && (
                                <>
                                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/50 rounded-full z-10"></div>
                                    <FaCamera className="size-10 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-100" />
                                </>
                            )
                        }
                    </Avatar>
                </div>
                <div className="w-full flex justify-center">
                    <div className="w-full max-w-[600px]">
                        <div className="flex sm:flex-row flex-col gap-y-3 sm:items-center gap-x-4">
                            <span className="text-xl cursor-pointer">
                                {username}
                            </span>
                            <div className="flex items-center justify-start gap-x-3">
                                <div>
                                    {
                                        isOwnProfile ? (
                                            <Link href="/home/profile/edit" className="bg-[#EFEFEF] hover:bg-[#DBDBDB] cursor-pointer sm:px-4 sm:py-2 px-1 py-2 rounded-lg ">
                                                <span className="text-sm font-semibold">Edit Profile</span>
                                            </Link>
                                        ) : (
                                            <Button
                                                variant={localFollowStatus === "following" || localFollowStatus === "pending" ? "profileButtons" : "smPrimary"}
                                                className="m-0 w-auto sm:max-w-none max-w-20"
                                                onClick={() => handleFollow(username)}
                                                disabled={loading}
                                            >
                                                {
                                                    localFollowStatus === "following" ? (
                                                        <>
                                                            {
                                                                loading ? (
                                                                    <Loader className="animate-spin" />
                                                                ) : (
                                                                    <span>Unfollow</span>
                                                                )
                                                            }
                                                        </>
                                                    ) : (
                                                        <>
                                                            {
                                                                localFollowStatus === "pending" ? (
                                                                    <>
                                                                        {
                                                                            loading ? (
                                                                                <Loader className="animate-spin" />
                                                                            ) : (
                                                                                <span>Requested</span>
                                                                            )
                                                                        }
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        {
                                                                            loading ? (
                                                                                <Loader className="animate-spin" />
                                                                            ) : (
                                                                                <span>Follow</span>
                                                                            )
                                                                        }
                                                                    </>
                                                                )
                                                            }
                                                        </>
                                                    )
                                                }
                                            </Button>
                                        )
                                    }
                                </div>
                                <div>
                                    {
                                        isOwnProfile ? (
                                            <Button variant="profileButtons" className="sm:max-w-none max-w-20">
                                                View archive
                                            </Button>
                                        ) : (
                                            <>
                                                {
                                                    !isPrivate && (
                                                        <Button variant="profileButtons" onClick={handleMessages} className="sm:max-w-none max-w-20">
                                                            Message
                                                        </Button>
                                                    )
                                                }
                                            </>
                                        )
                                    }
                                </div>
                            </div>
                            <div className="cursor-pointer sm:block hidden">
                                {
                                    isOwnProfile ? (
                                        <IoSettingsOutline className="size-6" />
                                    ) : (
                                        <HiDotsHorizontal className="size-6" />
                                    )
                                }
                            </div>
                        </div>
                        <div className="flex items-center gap-x-5 mt-4">
                            <div className="text-[#737373]">
                                <span className="font-semibold text-black">{String(posts_count)}</span> posts
                            </div>
                            <div className="text-[#737373]">
                                {
                                    isPrivate ? (
                                        <div>
                                            <span className="font-semibold text-black">{String(followers_count)}</span> followers
                                        </div>
                                    ) : (
                                        <Dialog>
                                            <DialogTrigger className="cursor-pointer">
                                                <span className="font-semibold text-black">{String(followers_count)}</span> followers
                                            </DialogTrigger>
                                            <DialogContent className="flex flex-col w-[400px] h-[400px] p-0">
                                                <DialogTitle className="w-full flex justify-center border-b py-4">Followers</DialogTitle>
                                                {
                                                    user_followers.length > 0 ? (
                                                        <>
                                                            {
                                                                user_followers.map((follower, i) => (
                                                                    <div className="w-full flex items-center justify-between px-4" key={i}>
                                                                        <div className="flex items-center justify-center gap-x-3">
                                                                            <div>
                                                                                <Avatar className="w-[50px] h-[50px]">
                                                                                    <AvatarImage src={`/${follower.profile_picture}`} className="w-[50px] h-[50px] bg-gradient-to-br" />
                                                                                </Avatar>
                                                                            </div>
                                                                            <div className="flex flex-col">
                                                                                <span className="font-semibold">{follower.username}</span>
                                                                                <span className="text-sm">{follower.fullname}</span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                ))
                                                            }
                                                        </>
                                                    ) : (
                                                        <div className="w-full h-full flex flex-col items-center justify-center gap-y-2">
                                                            <PiUserCirclePlusLight className="size-30" />
                                                            <h1 className="text-xl font-bold">Followers</h1>
                                                            <span className="text-sm text-gray-600">You'll see all the people who follow you here.</span>
                                                        </div>
                                                    )
                                                }

                                            </DialogContent>
                                        </Dialog>
                                    )
                                }

                            </div>
                            <div className="text-[#737373]">
                                {
                                    isPrivate ? (
                                        <>
                                            <span className="font-semibold text-black">{String(following_count)}</span> following
                                        </>
                                    ) : (
                                        <Dialog>
                                            <DialogTrigger className="cursor-pointer">
                                                <span className="font-semibold text-black">{String(following_count)}</span> following
                                            </DialogTrigger>
                                            <DialogContent className="flex flex-col w-[400px] h-[400px] p-0">
                                                <DialogTitle className="w-full flex justify-center border-b py-4">Following</DialogTitle>
                                                {
                                                    user_followings.length > 0 ? (
                                                        <>
                                                            {
                                                                user_followings.map((following, i) => (
                                                                    <div className="w-full flex items-center justify-between px-4" key={i}>
                                                                        <div className="flex items-center justify-center gap-x-3">
                                                                            <div>
                                                                                <Avatar className="w-[50px] h-[50px]">
                                                                                    <AvatarImage src={`/${following.profile_picture}`} className="w-[50px] h-[50px] bg-gradient-to-br" />
                                                                                </Avatar>
                                                                            </div>
                                                                            <div className="flex flex-col">
                                                                                <span className="font-semibold">{following.username}</span>
                                                                                <span className="text-sm">{following.fullname}</span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                ))
                                                            }
                                                        </>
                                                    ) : (
                                                        <div className="w-full h-full flex flex-col items-center justify-center gap-y-2">
                                                            <PiUserCirclePlusLight className="size-30" />
                                                            <h1 className="text-xl font-bold">People you follow</h1>
                                                            <span className="text-sm text-gray-600">Once you follow people, you'll see them here.</span>
                                                        </div>
                                                    )
                                                }
                                            </DialogContent>
                                        </Dialog>
                                    )
                                }
                            </div>
                        </div>
                        <div className="mt-4">
                            <span className="font-semibold text-sm">{fullname}</span>
                        </div>
                        {
                            bio !== null && (
                                <div className="mt-1">
                                    <span className="text-sm">{bio}</span>
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>
            {
                !isPrivate && (
                    <div className="flex flex-col items-center gap-y-2 mt-6 cursor-pointer">
                        <div className="relative w-[82px] h-[82px]">
                            <div className="w-[82px] h-[82px] rounded-full border border-[#dbdbdb]" />
                            <div className="w-[77px] h-[77px] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#f5f5f5]" />
                            <GoPlus className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-15 text-[#dbdbdb]" />
                        </div>
                        <span className="text-xs font-semibold">New</span>
                    </div>
                )
            }
        </div>
    );
}