import { IconType } from "react-icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogFooter, DialogPortal, DialogTrigger } from "@/components/ui/dialog";
import { DialogContent, DialogDescription, DialogOverlay, DialogTitle } from "@radix-ui/react-dialog";
import { useEffect, useRef, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useRouter } from "next/navigation";
import { Loader } from "lucide-react";
import Link from "next/link";
import SearchInput from "./SearchInput";
import Image from "next/image";
import axios from "axios";

type SidebarLinksProps = {
    icon: IconType;
    text: string;
    href?: string;
    size: string;
    profilePicture?: string;
    username?: string;
}

type NotificationsType = {
    created_at: string;
    from_user: {
        username: string;
        profile_picture: string;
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

type ResultsType = {
    fullname: string;
    id: number;
    profile_picture: string;
    username: string;
}

export default function SidebarLinks({ icon: Icon, text, href, size, profilePicture, username }: SidebarLinksProps) {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [isFileUpload, setIsFileUpload] = useState<boolean>(false);
    const [selectedImage, setSelectedImage] = useState("");
    const [openDialog, setOpenDialog] = useState(false);
    const [isOpen, setIsOpen] = useState(false)
    const [notifications, setNotifications] = useState<Array<NotificationsType>>([]);
    const [loading, setLoading] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [rejectLoading, setRejectLoading] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Array<ResultsType>>([]);
    const [queryLoading, setQueryLoading] = useState(false);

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

    const openFileInput = () => {
        inputRef.current?.click();
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] || null;
        setFile(file);

        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setSelectedImage(imageUrl);
        }
    }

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
        setIsFileUpload(!!file);

        if (file) {
            setValue("file", file);
            setValue("imageSrc", file.name);
        }
    }, [file]);

    const { register, handleSubmit, setValue } = useForm<FieldValues>({
        defaultValues: {
            description: ""
        }
    });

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

    const onSubmit: SubmitHandler<FieldValues> = (data) => {
        const token = localStorage.getItem("access_token");
        const formData = new FormData();

        formData.append("description", data.description)

        if (data.file) {
            formData.append("file", data.file);
            formData.append("image_src", data.file.name)
        }

        axios.post("http://127.0.0.1:8000/api/posts/post", formData, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            }
        }).then(res => {
            if (res.status === 201) {
                setIsFileUpload(false);
                setOpenDialog(false);
            }
        }).catch(err => {
            setOpenDialog(false);
            console.log(err);
        }).finally(() => {
            setOpenDialog(false);
        });
    }

    useEffect(() => {
        fetchNotifications();
    }, [isOpen]);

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

    if (text === "Search") {
        return (
            <Popover>
                <PopoverTrigger
                    className="w-full h-[56px] p-[12px] my-[4px] hover:bg-[#eeeeee] rounded-lg flex items-center justify-start transition-all cursor-pointer"
                    title="Search"
                >
                    <div className="flex items-center justify-center">
                        <Icon className="size-7" />
                        <span className={cn(
                            size === "default" && "xl:block hidden font-semibold text-md pl-[16px]",
                            size === "sm" && "hidden"
                        )}>
                            {text}
                        </span>
                    </div>
                </PopoverTrigger>
                <PopoverContent side="left" align="start" className="w-[390px] h-screen flex flex-col animate-in slide-in-from-left-20 p-0">
                    <div className="pt-[12px] pr-[14px] pb-[36px] pl-[24px] my-[8px]">
                        <h1 className="text-[24px] font-semibold">Search</h1>
                    </div>
                    <div className="w-full h-full">
                        <div className="mx-[16px] mb-[24px]">
                            <SearchInput query={query} setQuery={setQuery} queryLoading={queryLoading} />
                        </div>
                        <div className="border-b" />
                        <div className="pt-[12px] w-full h-full">
                            <div className="flex flex-col h-full">
                                <div className="pt-[4px] mt-[6px] mb-[8px] mx-[24px]">
                                    <h4 className="font-semibold">Recent</h4>
                                </div>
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
                                                                <AvatarImage src={`/${result.profile_picture}`} className="w-[44px] h-[44px] mr-[12px]" />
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
                                        <div className="flex flex-grow items-center justify-center">
                                            <span className="text-[#737373] text-sm font-semibold">No recent searches.</span>
                                        </div>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        );
    }

    if (text === "Notifications") {
        return (
            <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger
                    className="w-full h-[56px] p-[12px] my-[4px] hover:bg-[#eeeeee] rounded-lg flex items-center justify-start transition-all cursor-pointer"
                    title="Notifications"
                >
                    <div className="flex items-center justify-center">
                        <Icon className="size-7" />
                        <span className={cn(
                            size === "default" && "xl:block hidden font-semibold text-md pl-[16px]",
                            size === "sm" && "hidden"
                        )}>
                            {text}
                        </span>
                    </div>
                </PopoverTrigger>
                <PopoverContent side="left" align="start" className="w-[390px] h-screen flex flex-col animate-in slide-in-from-left-20 p-0">
                    <div className="flex items-center justify-between">
                        <div className="pt-[12px] pr-[14px] pb-[36px] pl-[24px] my-[8px]">
                            <h1 className="text-[24px] font-semibold">Notifications</h1>
                        </div>
                        <div className="pt-[12px] pr-[14px] pb-[36px] pl-[24px] my-[8px]">
                            <span className="cursor-pointer text-[#0095F6] text-sm font-semibold hover:text-black">Filter</span>
                        </div>
                    </div>
                    <div className="w-full h-full">
                        <div className="px-[24px]">
                            <span className="font-bold">Notification Day</span>
                        </div>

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
                                                                <AvatarImage src={`/${notification.from_user.profile_picture}`} className="w-[44px] h-[44px] mr-[12px]" />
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
                    </div>
                </PopoverContent>
            </Popover>
        );
    }

    if (text === "Create") {
        return (
            <Dialog open={openDialog} onOpenChange={(isOpen) => {
                setOpenDialog(isOpen);
            }}>
                <DialogTrigger
                    className="w-full p-[12px] cursor-pointer hover:bg-[#eeeeee] rounded-lg"
                    onClick={() => setOpenDialog(true)}
                    asChild
                    title="Create"
                >
                    <div className="flex items-center justify-start">
                        <Icon className="size-7" />
                        <span className={cn(
                            size === "default" && "xl:block hidden font-semibold text-md pl-[16px]",
                            size === "sm" && "hidden"
                        )}>
                            {text}
                        </span>
                    </div>
                </DialogTrigger>
                <DialogPortal>
                    <DialogOverlay className="fixed inset-0 bg-black/50 z-[99998]" />
                    {
                        isFileUpload ? (
                            <DialogContent className="w-[700px] h-[700px] bg-[#333] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[99999]">
                                <DialogTitle />
                                <div className="w-full h-full flex items-center justify-center">
                                    <div className="w-[500px] h-full">
                                        <Image width={500} height={500} src={`${selectedImage}`} alt="Share Image" className="h-full object-cover" />
                                    </div>
                                    <div className="flex-1 h-full">
                                        <div className="flex items-center p-3 gap-3">
                                            <Avatar className="w-8 h-8">
                                                <AvatarImage src={`/${profilePicture}`} className="w-8 h-8" />
                                            </Avatar>
                                            <span className="text-white text-sm font-semibold">{username}</span>
                                        </div>
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            <div className="p-3">
                                                <textarea {...register("description")} name="description" id="" placeholder="Write Something." className="text-white text-sm w-[180px] h-[200px] p-1 outline-none" />
                                            </div>
                                            <div>
                                                <Button type="submit" variant="smPrimary">Share</Button>
                                            </div>
                                        </form>
                                        <div className="flex items-center justify-center">
                                            <Button variant="sup" onClick={() => setIsFileUpload(false)}>
                                                <IoMdArrowRoundBack className="text-white" />
                                                <span className="text-white">Back</span>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </DialogContent>
                        ) : (
                            <DialogContent className="w-[700px] h-[700px] bg-[#333] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[99999]">
                                <div className="w-full h-full flex flex-col items-center justify-center">
                                    <DialogTitle>
                                        <svg aria-label="Icon to represent media such as images or videos" fill="#fff" height="77" role="img" viewBox="0 0 97.6 77.3" width="96"><title>Icon to represent media such as images or videos</title><path d="M16.3 24h.3c2.8-.2 4.9-2.6 4.8-5.4-.2-2.8-2.6-4.9-5.4-4.8s-4.9 2.6-4.8 5.4c.1 2.7 2.4 4.8 5.1 4.8zm-2.4-7.2c.5-.6 1.3-1 2.1-1h.2c1.7 0 3.1 1.4 3.1 3.1 0 1.7-1.4 3.1-3.1 3.1-1.7 0-3.1-1.4-3.1-3.1 0-.8.3-1.5.8-2.1z" fill="#fff"></path><path d="M84.7 18.4 58 16.9l-.2-3c-.3-5.7-5.2-10.1-11-9.8L12.9 6c-5.7.3-10.1 5.3-9.8 11L5 51v.8c.7 5.2 5.1 9.1 10.3 9.1h.6l21.7-1.2v.6c-.3 5.7 4 10.7 9.8 11l34 2h.6c5.5 0 10.1-4.3 10.4-9.8l2-34c.4-5.8-4-10.7-9.7-11.1zM7.2 10.8C8.7 9.1 10.8 8.1 13 8l34-1.9c4.6-.3 8.6 3.3 8.9 7.9l.2 2.8-5.3-.3c-5.7-.3-10.7 4-11 9.8l-.6 9.5-9.5 10.7c-.2.3-.6.4-1 .5-.4 0-.7-.1-1-.4l-7.8-7c-1.4-1.3-3.5-1.1-4.8.3L7 49 5.2 17c-.2-2.3.6-4.5 2-6.2zm8.7 48c-4.3.2-8.1-2.8-8.8-7.1l9.4-10.5c.2-.3.6-.4 1-.5.4 0 .7.1 1 .4l7.8 7c.7.6 1.6.9 2.5.9.9 0 1.7-.5 2.3-1.1l7.8-8.8-1.1 18.6-21.9 1.1zm76.5-29.5-2 34c-.3 4.6-4.3 8.2-8.9 7.9l-34-2c-4.6-.3-8.2-4.3-7.9-8.9l2-34c.3-4.4 3.9-7.9 8.4-7.9h.5l34 2c4.7.3 8.2 4.3 7.9 8.9z" fill="#fff"></path><path d="M78.2 41.6 61.3 30.5c-2.1-1.4-4.9-.8-6.2 1.3-.4.7-.7 1.4-.7 2.2l-1.2 20.1c-.1 2.5 1.7 4.6 4.2 4.8h.3c.7 0 1.4-.2 2-.5l18-9c2.2-1.1 3.1-3.8 2-6-.4-.7-.9-1.3-1.5-1.8zm-1.4 6-18 9c-.4.2-.8.3-1.3.3-.4 0-.9-.2-1.2-.4-.7-.5-1.2-1.3-1.1-2.2l1.2-20.1c.1-.9.6-1.7 1.4-2.1.8-.4 1.7-.3 2.5.1L77 43.3c1.2.8 1.5 2.3.7 3.4-.2.4-.5.7-.9.9z" fill="#fff"></path></svg>
                                    </DialogTitle>
                                    <DialogDescription>
                                        <span className="text-white text-lg font-medium">
                                            Drag photos and videos here
                                        </span>
                                    </DialogDescription>
                                    <DialogFooter>
                                        <Button variant="primary" id="selectFile" onClick={() => openFileInput()}>Select from computer</Button>
                                        <input type="file" className="hidden" ref={inputRef} onChange={handleFileChange} />
                                    </DialogFooter>
                                </div>
                            </DialogContent>
                        )
                    }

                </DialogPortal>
            </Dialog>
        );
    }

    return (
        <Link href={href ? href : ""} title={text}>
            <div className="w-full h-[56px] p-[12px] my-[4px] hover:bg-[#eeeeee] rounded-lg flex items-center justify-start transition-all">
                <div className="flex items-center justify-center">
                    {
                        text === "Profile" ? (
                            <Avatar className="w-[28px] h-[28px]">
                                <AvatarImage src={`/${profilePicture}`} className="w-[28px] h-[28px]" />
                            </Avatar>
                        ) : (
                            <Icon className="size-7" />
                        )
                    }
                    <span className={cn(
                        size === "default" && "xl:block hidden font-semibold text-md pl-[16px]",
                        size === "sm" && "hidden"
                    )}>
                        {text}
                    </span>
                </div>
            </div>
        </Link>
    );
}