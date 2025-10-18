import { TbUserSquare } from "react-icons/tb";

type PostTaggedProps = {
    isOwnProfile: boolean;
}

export default function PostTagged({ isOwnProfile }: PostTaggedProps) {
    return (
        <div className="w-full">
            <div className="w-full flex items-center justify-center mt-8">
                <div className="w-full max-w-[350px] flex flex-col items-center justify-center">
                    <div className="border border-black rounded-full w-16 h-16 flex items-center justify-center">
                        <TbUserSquare />
                    </div>
                    {
                        isOwnProfile ? (
                            <>
                                <div className="mt-4">
                                    <span className="text-3xl font-bold">Photos of you</span>
                                </div>
                                <div className="mt-2">
                                    <span className="text-sm">When people tag you in photos, they'll appear here.</span>
                                </div>
                            </>
                        ) : (
                            <div className="mt-4">
                                <span className="text-3xl font-bold">No Photos</span>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    );
}