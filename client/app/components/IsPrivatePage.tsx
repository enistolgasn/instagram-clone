import { RxLockClosed } from "react-icons/rx";

export default function IsPrivatePage() {
    return (
        <div className="w-full pt-8">
            <div className="flex items-center justify-center border-t gap-x-2 py-6">
                <div className="border border-black rounded-full p-2">
                    <RxLockClosed className="size-7" />
                </div>
                <div className="flex flex-col justify-center">
                    <span className="text-sm font-semibold">This account is private</span>
                    <span className="text-sm">Follow to see their photos and videos.</span>
                </div>
            </div>
        </div>
    );
}