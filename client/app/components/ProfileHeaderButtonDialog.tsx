import { Button } from "@/components/ui/button";

type ProfileHeaderButtonDialogProps = {
    text: string;
    type: string;
}

export default function ProfileHeaderButtonDialog({ text, type }: ProfileHeaderButtonDialogProps) {
    return (
        <div className="flex flex-col items-center justify-center">
            <Button variant={type === "default" ? "postHeaderDialogButton" : "postHeaderDialogButtonDestructive"}>
                {text}
            </Button>
        </div>
    );
}