"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AiOutlineHeart } from "react-icons/ai";
import { AiFillHeart } from "react-icons/ai";
import { CgSmile } from "react-icons/cg";
import { IoChatbubbleOutline, IoPaperPlaneOutline } from "react-icons/io5";
import { RiBookmarkLine } from "react-icons/ri";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import PostLikes from "./PostLikes";
import axios from "axios";
import PostDialog from "./PostDialog";
import { cn } from "@/lib/utils";

type LikesType = {
    id: string;
    created_at: string;
    user: {
        id: string;
        username: string;
        fullname: string;
        profile_picture: string;
    };
}

type LoggedUserType = {
    id: string;
    profile_picture: string;
    username: string;
}

type PostFooterProps = {
    like_count: number;
    comments_count: number;
    description: String;
    username: String;
    likes: any;
    isLiked: boolean;
    postId: string;
    comments: Array<Object>;
    userImage: string;
    loggedUser: LoggedUserType;
}

export default function PostFooter({ like_count, likes, comments_count, description, username, isLiked, postId, comments, userImage, loggedUser }: PostFooterProps) {
    const [hidden, setHidden] = useState(true);

    const toggleLike = (postId: string) => {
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

    const { register, handleSubmit, watch, reset, formState: { isSubmitting } } = useForm<FieldValues>({
        defaultValues: {
            content: "",
            post: postId
        }
    });

    useEffect(() => {
        watch("content").length > 0 ? setHidden(false) : (setHidden(true));
    }, [watch("content")]);

    const onSubmit: SubmitHandler<FieldValues> = (data: any) => {
        reset();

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

    return (
        <div className="w-full mt-2">
            <div className="w-full mb-2">
                <div className="w-full flex justify-between">
                    <div className="w-full flex justify-start gap-x-2">
                        <Button variant="postFooterButtons" size="pNone" onClick={() => toggleLike(postId)}>
                            {
                                isLiked ? (
                                    <AiFillHeart className="size-7 text-rose-700" />
                                ) : (
                                    <AiOutlineHeart className="size-7" />
                                )
                            }
                        </Button>

                        <PostDialog
                            userImage={userImage}
                            username={username}
                            comments={comments}
                            comments_count={comments_count}
                            isLiked={isLiked}
                            postId={postId}
                            toggleLike={toggleLike}
                            icon={IoChatbubbleOutline}
                            loggedUser={loggedUser}
                        />

                        <Button variant="postFooterButtons" size="pNone">
                            <IoPaperPlaneOutline className="size-7" />
                        </Button>
                    </div>
                    <Button variant="postFooterButtons" size="pNone">
                        <RiBookmarkLine className="size-7" />
                    </Button>
                </div>
            </div>
            {
                like_count > 0 && (
                    <Dialog>
                        <DialogTrigger>
                            <div className="mb-1">
                                <span className="text-sm font-semibold cursor-pointer">{String(like_count)} likes</span>
                            </div>
                        </DialogTrigger>
                        <DialogContent className="flex flex-col w-[400px] h-[400px] px-0">
                            <DialogTitle className="w-full h-[20px] text-center">Likes</DialogTitle>
                            <div className="border-b" />
                            {
                                likes.map((like: LikesType, i: number) => (
                                    <PostLikes key={i} like={like} />
                                ))
                            }
                        </DialogContent>
                    </Dialog>
                )
            }
            <div className="flex mb-1 gap-x-1">
                <span className="font-semibold text-sm">{username}</span>
                <span className="text-sm">{description}</span>
            </div>
            <div className="mb-1">
                <PostDialog
                    userImage={userImage}
                    username={username}
                    comments={comments}
                    comments_count={comments_count}
                    isLiked={isLiked}
                    postId={postId}
                    toggleLike={toggleLike}
                    loggedUser={loggedUser}
                />
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex justify-between mb-4">
                    <textarea
                        {...register("content")}
                        className="w-full h-[20px] placeholder:text-sm text-sm leading-[20px] outline-none resize-none"
                        placeholder="Add a comment..."
                        name="content"
                    />
                    <Button
                        type="submit"
                        variant="second"
                        className={cn(
                            "py-0 px-2 h-[20px]",
                            hidden ? "hidden" : "block"
                        )}
                        disabled={isSubmitting}
                    >
                        Post
                    </Button>
                    <Button variant="smileIcon" size="pNone">
                        <CgSmile />
                    </Button>
                </div>
            </form>
            <div className="border-b bg-[#737373]" />
        </div>
    );
}