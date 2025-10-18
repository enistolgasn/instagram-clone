import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { IoIosArrowDown, IoMdCloseCircle } from "react-icons/io";
import { FaRegStar } from "react-icons/fa6";
import { AiOutlineHeart } from "react-icons/ai";
import { FiUsers } from "react-icons/fi";
import Link from "next/link";
import SearchInput from "./SearchInput";
import { useEffect, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CiSearch } from "react-icons/ci";
import { Loader } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type ResultsType = {
    fullname: string;
    id: number;
    profilePicture: string;
    username: string;
}

type NotificationsType = {
    created_at: string;
    from_user: {
        username: string;
        profilePicture: string;
    };
    id: number;
    is_read: boolean;
    status: string;
    notification_type: string;
    object_id: number;
    is_follower?: boolean; // O kişi seni takip ediyor mu?
    is_following?: boolean; // Sen onu takip ediyor musun?
    follow_request?: boolean;
}

export default function Topbar() {
    const [query, setQuery] = useState("");
    const [queryLoading, setQueryLoading] = useState(false);
    const [results, setResults] = useState<Array<ResultsType>>([]);
    const [open, setOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false)
    const [notifications, setNotifications] = useState<Array<NotificationsType>>([]);
    const [loading, setLoading] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [rejectLoading, setRejectLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        setQueryLoading(true);

        axios.get(`http://127.0.0.1:8000/api/search?query=${query}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setResults(res.data);
        }).catch(err => console.log(err)).finally(() => {
            setTimeout(() => {
                setQueryLoading(false);
            }, 1000);
        });
    }, [query]);

    const fetchNotifications = () => {
        if (isOpen) {
            const token = localStorage.getItem("access_token");

            axios.get("http://127.0.0.1:8000/api/notifications/notification", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then(res => {
                if (res.status === 200) {
                    setNotifications(res.data);
                }
            }).catch(err => console.log(err));
        }
    }

    useEffect(() => {
        fetchNotifications();
    }, [isOpen]);

    const handleFollow = (username: string, requestId: number) => {
        const token = localStorage.getItem("access_token");
        setLoading(true);

        axios.post(`http://127.0.0.1:8000/api/follows/toggle_follow/${username}`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            console.log(res.data);

            setNotifications(prev => prev.map(notification => {
                if (notification.id === requestId) {
                    return {
                        ...notification,
                        is_follower: res.data.is_follower,
                        is_following: res.data.is_following_back
                    }
                }

                return notification;
            }));

            fetchNotifications();
        }).catch(err => console.log(err)).finally(() => {
            setTimeout(() => {
                setLoading(false);
            }, 1000);
        });
    }

    const handleConfirm = (requestId: number) => {
        const token = localStorage.getItem("access_token");
        setConfirmLoading(true);

        axios.post(`http://127.0.0.1:8000/api/follows/follow_requests/respond/${requestId}`, { "action": "accept" }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setNotifications(prev => prev.map(notification => {
                if (notification.id === requestId) {
                    return {
                        ...notification,
                        is_follower: res.data.is_follower,
                        is_following: res.data.is_following_back
                    }
                }

                return notification;
            }));

            fetchNotifications();
        }).catch(err => console.log(err)).finally(() => {
            setTimeout(() => {
                setConfirmLoading(false);
            }, 1000);
        });
    }

    const handleReject = (requestId: number) => {
        const token = localStorage.getItem("access_token");
        setRejectLoading(true);

        axios.post(`http://127.0.0.1:8000/api/follows/follow_requests/respond/${requestId}`, { "action": "reject" }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            console.log(res.data);
        }).catch(err => console.log(err)).finally(() => {
            setTimeout(() => {
                setRejectLoading(false);
            }, 1000);
        });
    }

    return (
        <div className="w-full flex items-center justify-start">
            <div className="w-full md:block hidden">
                <div className="flex items-center justify-start gap-x-2 mt-[32px] pb-[12px]">
                    <Link href="#">
                        <span className="font-bold">For you</span>
                    </Link>
                    <Link href="#">
                        <span className="font-bold">Following</span>
                    </Link>
                </div>
                <div className="w-full border-b" />
            </div>
            <div className="w-full md:hidden block">
                <div className="flex items-center justify-between px-[4px] py-[8px]">
                    <div>
                        <DropdownMenu modal={false}>
                            <DropdownMenuTrigger>
                                <div className="flex items-center justify-center">
                                    <span className="font-semibold md:text-xl text-lg">For you</span>
                                    <IoIosArrowDown />
                                </div>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem className="cursor-pointer">
                                    <div className="w-full flex items-center justify-between">
                                        <span>Following</span>
                                        <FiUsers />
                                    </div>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer">
                                    <div className="w-full flex items-center justify-between">
                                        <span>Favorites</span>
                                        <FaRegStar />
                                    </div>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div className="flex md:w-full w-[200px] items-center justify-center gap-x-3">
                        <Popover open={open}>
                            <div className="w-full relative">
                                <PopoverTrigger asChild>
                                    <input
                                        value={query}
                                        type="text"
                                        id="search"
                                        className="w-full h-[40px] bg-[#efefef] outline-none py-[3px] px-[16px] rounded-md"
                                        onChange={e => setQuery(e.target.value)}
                                        onClick={() => setOpen(true)}
                                        onFocus={() => setOpen(true)}
                                        onBlur={() => setOpen(false)}

                                    />
                                </PopoverTrigger>
                                <label htmlFor="search" className="pointer-events-none">
                                    <div className={query ? "hidden" : "block"}>
                                        <div className="absolute top-1/2 -translate-y-1/2 left-[16px] flex items-center justify-center gap-x-2">
                                            <CiSearch className="size-5 text-[#737373]" />
                                            <span className="text-[#737373]">Search</span>
                                        </div>
                                    </div>
                                </label>
                                {
                                    query && (
                                        <>
                                            {
                                                queryLoading ? (
                                                    <Loader className={cn(
                                                        "animate-spin absolute top-1/2 -translate-y-1/2 right-[10px] size-4",
                                                    )} />
                                                ) : (
                                                    <Button type="button" variant="searchCloseButton" size="pNone" onClick={() => setQuery("")}>
                                                        <IoMdCloseCircle className="size-5" />
                                                    </Button>
                                                )
                                            }
                                        </>
                                    )
                                }
                            </div>
                            <PopoverContent side="bottom" className="p-0 m-0">
                                {
                                    results.length > 0 ? (
                                        <>
                                            {
                                                results.map((result, i) => (
                                                    <Link
                                                        href={`/home/profile/${result.username}`}
                                                        key={i} className="flex items-center justify-start gap-x-3 px-4 py-3 hover:bg-[#EFEFEF]"
                                                    >
                                                        <div>
                                                            <Avatar className="w-[44px] h-[44px]">
                                                                <AvatarImage src={`/${result.profilePicture}`} className="w-[44px] h-[44px] mr-[12px]" />
                                                            </Avatar>
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-semibold">{result.username}</span>
                                                            <span className="text-sm">{result.fullname}</span>
                                                        </div>
                                                    </Link>
                                                ))
                                            }
                                        </>
                                    ) : (
                                        <div className="flex flex-grow items-center justify-center p-4">
                                            <span className="text-[#737373] text-sm font-semibold">No recent searches.</span>
                                        </div>
                                    )
                                }
                            </PopoverContent>
                        </Popover>
                        <Dialog open={isOpen} onOpenChange={setIsOpen}>
                            <DialogTrigger className="cursor-pointer">
                                <AiOutlineHeart className="size-7" />
                            </DialogTrigger>
                            <DialogContent className="px-0 m-0">
                                <DialogTitle className="text-center">Notifications</DialogTitle>
                                {
                                    notifications.length > 0 ? (
                                        <>
                                            {
                                                notifications.map((notification, i) => (
                                                    <div key={i}>
                                                        <div className="block w-full hover:bg-[#F5F5F5] mt-2">
                                                            <div className="w-full h-full px-[24px] py-[8px]">
                                                                <div className="w-full flex items-center justify-between p-2">
                                                                    <div className="flex items-center justify-center gap-x-2">
                                                                        <Link href={`/home/profile/${notification.from_user.username}`}>
                                                                            <div className="w-[56px] h-[44px]">
                                                                                <Avatar className="w-[44px] h-[44px]">
                                                                                    <AvatarImage src={`/${notification.from_user.profilePicture}`} className="w-[44px] h-[44px] mr-[12px]" />
                                                                                </Avatar>
                                                                            </div>
                                                                        </Link>
                                                                        <div className="flex flex-col">
                                                                            <Link href={`/home/profile/${notification.from_user.username}`}>
                                                                                <span className="text-sm font-semibold">
                                                                                    {notification.from_user.username}
                                                                                </span>
                                                                            </Link>
                                                                            {
                                                                                notification.notification_type === "follow" && (
                                                                                    <span className="text-sm">
                                                                                        started following you.
                                                                                    </span>
                                                                                )
                                                                            }
                                                                            {
                                                                                notification.notification_type === "follow_request" && (
                                                                                    <span className="text-sm">
                                                                                        requested to follow you.
                                                                                    </span>
                                                                                )
                                                                            }
                                                                        </div>
                                                                    </div>
                                                                    <div className="flex items-center justify-center gap-x-2">
                                                                        {
                                                                            notification.notification_type === "follow" && (
                                                                                <Button
                                                                                    variant={(notification.is_following || notification.follow_request) ? "profileButtons" : "smPrimary"}
                                                                                    className="m-0 w-auto"
                                                                                    disabled={loading}
                                                                                    onClick={() => handleFollow(notification.from_user.username, notification.object_id)}
                                                                                >
                                                                                    {
                                                                                        loading ? (
                                                                                            <Loader className="animate-spin" />
                                                                                        ) : (
                                                                                            notification.is_following
                                                                                                ? "Unfollow"
                                                                                                : notification.follow_request
                                                                                                    ? "Requested"
                                                                                                    : notification.is_follower
                                                                                                        ? "Follow Back"
                                                                                                        : "Follow"
                                                                                        )
                                                                                    }
                                                                                </Button>
                                                                            )
                                                                        }
                                                                        {
                                                                            notification.notification_type === "follow_request" && (
                                                                                <>
                                                                                    <Button
                                                                                        variant="xsPrimary"
                                                                                        size="sm"
                                                                                        className="p-0 m-0"
                                                                                        disabled={confirmLoading || rejectLoading}
                                                                                        onClick={() => handleConfirm(notification.object_id)}
                                                                                    >
                                                                                        {
                                                                                            confirmLoading ? (
                                                                                                <Loader className="animate-spin" />
                                                                                            ) : (
                                                                                                "Confirm"
                                                                                            )
                                                                                        }
                                                                                    </Button>
                                                                                    <Button
                                                                                        variant="xsProfileButtons"
                                                                                        size="sm"
                                                                                        disabled={rejectLoading || confirmLoading}
                                                                                        onClick={() => handleReject(notification.object_id)}
                                                                                    >
                                                                                        {
                                                                                            rejectLoading ? (
                                                                                                <Loader className="animate-spin" />
                                                                                            ) : (
                                                                                                "Delete"
                                                                                            )
                                                                                        }
                                                                                    </Button>
                                                                                </>
                                                                            )
                                                                        }
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            }
                                        </>
                                    ) : (
                                        <div className="text-center p-4">
                                            <span className="text-sm font-semibold text-[#737373]">Notification not found.</span>
                                        </div>
                                    )
                                }
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
                <div className="w-full border-b" />
            </div>
        </div>
    );
}