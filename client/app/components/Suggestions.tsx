import { Button } from "@/components/ui/button";
import SuggestionUsers from "./SuggestionUsers";

export default function Suggestions() {
    return (
        <div className="mt-8 pl-16">
            <SuggestionUsers buttonText="Switch" />
            <div className="flex items-center justify-between mt-4">
                <span className="font-semibold text-sm text-[#737373]">Suggested for you</span>
                <Button variant="seeAll" size="pNone">See All</Button>
            </div>
            <SuggestionUsers buttonText="Follow" />
            <SuggestionUsers buttonText="Follow" />
            <SuggestionUsers buttonText="Follow" />
            <SuggestionUsers buttonText="Follow" />
        </div>
    );
}