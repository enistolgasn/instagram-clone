import { Button } from "@/components/ui/button";
import { PiCameraLight } from "react-icons/pi";

type ProfilePostsProps = {
    title: string;
    text: string;
    buttonText: string;
}

export default function ProfilePosts({ title, text, buttonText }: ProfilePostsProps) {
    return (
        <div className="w-full max-w-[250px] border rounded-md p-3 flex flex-col items-center mt-4">
            <div className="border border-black rounded-full">
                <div className="p-2">
                    <PiCameraLight className="size-12" />
                </div>
            </div>
            <div className="mt-2">
                <span className="font-semibold text-sm">
                    {title}
                </span>
            </div>
            <div className="mt-4">
                <span className="text-xs text-[#737373]">
                    {text}
                </span>
            </div>
            <div className="mt-8">
                <Button variant="primary" className="w-[170px]">
                    {buttonText}
                </Button>
            </div>
        </div>
    );
}