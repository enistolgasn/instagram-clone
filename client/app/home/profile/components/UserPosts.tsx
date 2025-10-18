import { IoChatbubble, IoChatbubbleOutline, IoPaperPlaneOutline } from "react-icons/io5";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { HiDotsHorizontal } from "react-icons/hi";
import { Button } from "@/components/ui/button";
import { RiBookmarkLine } from "react-icons/ri";
import { CgSmile } from "react-icons/cg";
import { cn } from "@/lib/utils";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import Image from "next/image";
import Comments from "@/app/components/Comments";
import axios from "axios";

type LoggedUserType = {
    id: string;
    profile_picture: string;
    username: string;
}

type UserPostsProps = {
    post: any;
    isOwnProfile: boolean;
    loggedUser: LoggedUserType;
}

export default function UserPosts({ post, isOwnProfile, loggedUser }: UserPostsProps) {
    const { id, image_src, comments_count, like_count, comments, is_liked, username, user_image } = post;
    const [hidden, setHidden] = useState(true);

    const { register, handleSubmit, watch } = useForm<FieldValues>({
        defaultValues: {
            content: "",
            post: id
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
        watch("content").length > 0 ? setHidden(false) : setHidden(true);
    }, [watch("content")]);

    const toggleLike = (postId: number) => {
        const token = localStorage.getItem("access_token");

        axios.post(`http://127.0.0.1:8000/api/likes/like/${postId}`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            if (res.status === 200) {
                console.log("Complete");
            }
        }).catch(err => console.log(err));
    }

    const handleDelete = (postId: string) => {
        const token = localStorage.getItem("access_token");

        axios.delete(`http://127.0.0.1:8000/api/posts/post/${postId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            console.log(res.data);
            console.log("Post Delete Successfully");
            window.location.reload();
        }).catch(err => console.log(err));
    }
    
    return (
        <Dialog>
            <DialogTrigger className="cursor-pointer">
                <div className="relative w-[300px] h-[400px] cursor-pointer group overflow-hidden">
                    <Image
                        width={300}
                        height={400}
                        src={`/${image_src}`}
                        alt="User Post"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div
                        className="flex items-center justify-center gap-x-2 absolute text-white top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 duration-300"
                    >
                        {
                            isOwnProfile ? (
                                <>
                                    <IoChatbubble className="size-7" />
                                    <span className="font-semibold">{comments_count}</span>
                                </>
                            ) : (
                                <>
                                    <div className="flex items-center justify-center gap-x-2">
                                        <AiFillHeart className="size-7" />
                                        <span className="font-semibold">{like_count}</span>
                                    </div>
                                    <div className="flex items-center justify-center gap-x-2">
                                        <IoChatbubble className="size-7" />
                                        <span className="font-semibold">{comments_count}</span>
                                    </div>
                                </>
                            )
                        }
                    </div>
                </div>
            </DialogTrigger>
            <DialogContent className="w-full min-w-[1000px] h-full max-h-[920px] items-center justify-center rounded-none p-0 bg-white z-[9999]">
                <DialogTitle className="hidden" />
                <div className="flex justify-center w-[1000px] max-w-[1000px]">
                    <div className="w-full max-w-[510px]">
                        <Image width={905} height={510} src={`/${image_src}`} alt="Post Image" className="h-[905px] w-[510px]" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <div className="flex items-center justify-between border-b gap-x-2 p-4">
                            <div className="flex items-center gap-x-2">
                                <Avatar className="w-8 h-8">
                                    <AvatarImage src={`/${user_image}`} className="w-8 h-8" />
                                </Avatar>
                                <span className="font-semibold">{username}</span>
                            </div>
                            <div>
                                <Dialog>
                                    <DialogTrigger className="hover:opacity-50 cursor-pointer">
                                        <HiDotsHorizontal className="size-5" />
                                    </DialogTrigger>
                                    <DialogContent className="w-[300px] z-[9999] [&>button]:hidden">
                                        <DialogTitle className="hidden" />
                                        <div>
                                            {
                                                isOwnProfile ? (
                                                    <>
                                                        <Button variant="postHeaderDialogButtonDestructive" onClick={() => handleDelete(post.id)}>
                                                            Delete
                                                        </Button>
                                                        <Button variant="postHeaderDialogButton">
                                                            Edit
                                                        </Button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Button variant="postHeaderDialogButtonDestructive">
                                                            Report
                                                        </Button>
                                                        <Button variant="postHeaderDialogButton">
                                                            Share to...
                                                        </Button>
                                                    </>
                                                )
                                            }
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                        <div className="w-full flex flex-col flex-1">
                            {
                                comments.map((comment: any, i: number) => (
                                    <Comments comments_count={comments_count} comment={comment} key={i} loggedUser={loggedUser} />
                                ))
                            }
                        </div>
                        <div className="flex flex-col justify-end mt-auto">
                            <div className="flex items-center justify-between border-t border-b p-4">
                                <div className="flex items-center gap-x-2">
                                    <Button variant="postFooterButtons" size="pNone" onClick={() => toggleLike(id)}>
                                        {
                                            is_liked ? (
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