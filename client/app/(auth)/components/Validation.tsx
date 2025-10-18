import { useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import FormLogo from "./FormLogo";
import Link from "next/link";
import Input from "./Input";
import Image from "next/image";

type ValidationProps = {
    onBack: () => void;
}

export default function Validation({ onBack }: ValidationProps) {
    const [disabled, setDisabled] = useState(true);

    const { register, handleSubmit, watch, formState: { errors } } = useForm<FieldValues>({
        defaultValues: {
            emailConfirmation: ""
        }
    });

    const onSubmit: SubmitHandler<FieldValues> = (data: any) => console.log(data);

    useEffect(() => {
        watch("emailConfirmation").length > 5 ? setDisabled(false) : setDisabled(true);
    }, [watch("emailConfirmation")]);

    return (
        <div className="w-full h-full flex items-center justify-center">
            <div className="w-full max-w-[350px] flex-col items-center justify-center">
                <div className="w-full flex-col items-center justify-center border border-[#dbdbdb] mb-[12px]">
                    <FormLogo name="validation" />
                    <div className="flex items-center justify-center">
                        <span className="text-sm mx-[20px] my-[10px] text-center">
                            Enter the confirmation code we sent to [user_email] <Link href="#" className="text-[0095F6] hover:text-[00376B] font-semibold">Resend Code.</Link>
                        </span>
                    </div>
                    <div className="w-full flex flex-col items-center justify-center my-[8px]">
                        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
                            <Input
                                text="Phone number, username, or email"
                                type="text"
                                name="emailConfirmation"
                                register={register}
                                validation={{
                                    required: "Username is required.",
                                    minLength: {
                                        value: 1,
                                        message: "This field is include minimum 1 character."
                                    },
                                    pattern: {
                                        value: /^[A-Za-z0-9]+$/,
                                        message: "Plase enter char and num"
                                    }
                                }}
                            />
                            <div className="w-full flex items-center justify-center mt-[16px]">
                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="sm"
                                    disabled={disabled}
                                >
                                    Next
                                </Button>
                            </div>
                            <div className="w-full flex items-center justify-center mt-[16px]">
                                <Button
                                    type="button"
                                    variant="sup"
                                    size="sm"
                                    onClick={onBack}
                                >
                                    Go back
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="flex items-center justify-center border border-[#dbdbdb] mb-[10px] py-[20px]">
                    <div className="flex-col items-center justify-center">
                        <div>
                            <span className="text-sm">
                                Have an account?
                            </span>
                        </div>
                        <div className="pl-1 text-center">
                            <Link href="/" className="text-sm font-semibold text-[#0095F6]">
                                Log in
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="w-full flex-col items-center justify-center">
                    <div className="flex items-center justify-center my-[10px]">
                        <span>Get the app.</span>
                    </div>
                    <div className="flex items-center justify-center gap-x-2">
                        <Link href="#">
                            <Image src="/google-play.png" width={150} height={100} alt="Google Play Store" />
                        </Link>
                        <Link href="#">
                            <Image src="/microsoft.png" width={120} height={100} alt="Microsoft" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}