import { Avatar, AvatarImage } from "@/components/ui/avatar";

type StoryItemProps = {
    imageSrc: string;
    username: string;
}

export default function StoryItem({ imageSrc, username }: StoryItemProps) {
    return (
        <li className="w-[72px] h-[84px] flex flex-col items-center justify-center">
            <div className="w-[72px] h-[68px] relative">
                <div className="w-[60px] h-[60px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"></div>
                <Avatar className="w-[56px] h-[56px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <AvatarImage src={imageSrc} className="w-[56px] h-[56px] object-cover" />
                </Avatar>
            </div>
            <span className="text-sm">
                {username}
            </span>
        </li>
    );
}