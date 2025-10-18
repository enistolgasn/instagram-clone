import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import axios from "axios";
import { HiDotsHorizontal } from "react-icons/hi";

type CommentType = {
    content: string;
    created_at: string;
    id: string;
    post: string;
    user: {
        id: string;
        profile_picture: string;
        username: string;
    };
}

type LoggedUserType = {
    id: string;
    profile_picture: string;
    username: string;
}

type CommentsProps = {
    comments_count: number;
    comment: CommentType;
    loggedUser: LoggedUserType;
}

export default function Comments({ comments_count, comment, loggedUser }: CommentsProps) {
    const { id, content, user, created_at } = comment;

    const timeSinceComment = (commentTimeString: string) => {
        const commentDate = new Date(commentTimeString);
        const now = new Date();
        const seconds = Math.floor((now.getTime() - commentDate.getTime()) / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const weeks = Math.floor(days / 7);

        if (seconds < 60) return `${seconds}s`
        if (minutes < 60) return `${minutes}m`
        if (hours < 24) return `${hours}h`
        if (days < 7) return `${days}d`
        if (days < 30) return `${weeks}w`

        return commentDate.toLocaleDateString('en-US', {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    const handleDelete = (commendId: string) => {
        const token = localStorage.getItem("access_token");

        axios.delete(`http://127.0.0.1:8000/api/comments/comment/${commendId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            console.log("Comment Delete Successfully");
        }).catch(err => console.log(err));
    }

    return (
        <>
            {
                comments_count > 0 ? (
                    <div className="px-4 py-2">
                        <div className="h-[50px] flex items-center gap-x-2">
                            <Avatar className="w-8 h-8">
                                <AvatarImage src={`/${user.profile_picture}`} className="w-8 h-8" />
                            </Avatar>
                            <div className="flex flex-col justify-center gap-x-2">
                                <div className="flex items-center gap-x-2">
                                    <span className="font-semibold">{user.username}</span>
                                    <span className="text-sm">{content}</span>
                                </div>
                                <div className="flex items-center gap-x-2">
                                    <span className="text-xs">{timeSinceComment(created_at)}</span>
                                    <Dialog>
                                        <DialogTrigger className="cursor-pointer">
                                            <HiDotsHorizontal />
                                        </DialogTrigger>
                                        <DialogContent className="flex justify-center w-[300px] z-[9999]">
                                            <DialogTitle className="hidden" />
                                            {
                                                loggedUser.username === user.username ? (
                                                    <Button variant="postHeaderDialogButtonDestructive" onClick={() => handleDelete(id)}>
                                                        Delete
                                                    </Button>
                                                ) : (
                                                    <Button variant="postHeaderDialogButtonDestructive">
                                                        Report
                                                    </Button>
                                                )
                                            }
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="w-full flex flex-col items-center justify-center">
                        <h1 className="font-bold text-3xl">No comments yet.</h1>
                        <span className="text-base">Start the conversation.</span>
                    </div>
                )
            }
        </>
    );
}