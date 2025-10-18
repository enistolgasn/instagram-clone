import { Button } from "@/components/ui/button";
import { PiBookmarkSimpleThin } from "react-icons/pi";

export default function ProfileSaved() {
    return (
        <div className="w-full">
            <div className="w-full flex items-center justify-between">
                <span className="text-xs text-[#737373]">Only you can see what you've saved</span>
                <Button variant="second">
                    + New Collection
                </Button>
            </div>
            <div className="w-full flex items-center justify-center mt-8">
                <div className="w-full max-w-[350px] flex flex-col items-center justify-center">
                    <div className="border border-black rounded-full w-16 h-16 flex items-center justify-center">
                        <PiBookmarkSimpleThin className="size-9" />
                    </div>
                    <div className="mt-4">
                        <span className="text-3xl font-bold">Save</span>
                    </div>
                    <div className="mt-2">
                        <span className="text-sm">Save photos and videos that you want to see again. No one is notified, and only you can see what you've saved.</span>
                    </div>
                </div>
            </div>
        </div>
    );
}