import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type LikeType = {
    id: string;
    created_at: string;
    user: {
        id: string;
        username: string;
        fullname: string;
        profile_picture: string;
    };
}

type PostLikesProps = {
    like: LikeType;
}

export default function PostLikes({ like }: PostLikesProps) {
    const { user } = like;

    return (
        <div className="w-full flex items-center justify-between px-4">
            <div className="w-full flex items-center gap-x-3">
                <div>
                    <Avatar className="w-12 h-12">
                        <AvatarImage src={`/${user.profile_picture}`} className="w-12 h-12" />
                    </Avatar>
                </div>
                <div className="flex flex-col">
                    <span className="font-semibold">{user.username}</span>
                    <span className="text-sm">{user.fullname}</span>
                </div>
            </div>
            <div>
                <Button variant="smPrimary" className="m-0">Follow</Button>
            </div>
        </div>
    );
}