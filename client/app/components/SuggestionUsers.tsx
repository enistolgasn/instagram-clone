import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type SuggestionUsersProps = {
    buttonText: string;
}

export default function SuggestionUsers({ buttonText }: SuggestionUsersProps) {
    return (
        <div className="flex items-center justify-between my-4">
            <div className="flex items-center justify-center">
                <Avatar className="w-11 h-11">
                    <AvatarImage src="/user.jfif" className="w-11 h-11" />
                </Avatar>
                <div className="flex flex-col items-start justify-center ml-4">
                    <Button variant="suggestionButton" size="pNone">
                        username
                    </Button>
                    <span className="text-sm text-[#737373]">Fullname</span>
                </div>
            </div>
            <div>
                <Button variant="second" size="pNone">
                    <span className="text-xs">
                        {buttonText}
                    </span>
                </Button>
            </div>
        </div>
    );
}