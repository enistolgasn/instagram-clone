import { cn } from "@/lib/utils";

type FormLogoProps = {
    name: string;
}

export default function FormLogo({ name }: FormLogoProps) {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className="mt-[28px] mb-[12px] flex items-center justify-center">
                <div className={cn(
                    "bg-[url('/form-logo.png')] bg-[0px_-52px] bg-auto bg-no-repeat w-[175px] h-[51px]",
                    name === "second-logo" && "bg-[url()] bg-[0px_-200px] bg-auto bg-no-repeat w-[140px] h-[95px]",
                    name === "validation" && "bg-[url()] bg-[0px_-400px] mb-0 bg-auto bg-no-repeat w-[95px] h-[95px]"
                )} />
            </div>
            {
                name === "second-logo" && (
                    <span className="font-semibold mb-2">
                        Add your birthday
                    </span>
                )
            }
            {
                name === "validation" && (
                    <span className="font-semibold mb-2">
                        Enter Confirmation Code
                    </span>
                )
            }
        </div>
    );
}