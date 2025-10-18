import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { IoLogoFacebook } from "react-icons/io";
import FormLogo from "./FormLogo";
import Or from "./Or";
import Input from "./Input";
import Link from "next/link";
import Image from "next/image";

type SignupFormProps = {
    onNext: () => void;
    setData: Dispatch<SetStateAction<null>>;
}

export default function SignupForm({ onNext, setData }: SignupFormProps) {
    const [disabled, setDisabled] = useState(true);

    const { register, handleSubmit, watch, formState: { errors } } = useForm<FieldValues>({
        defaultValues: {
            mobileNumberOrEmail: "",
            password: "",
            fullname: "",
            username: ""
        }
    });

    const onSubmit: SubmitHandler<FieldValues> = (data: any) => {
        onNext();
        setData(data);
    }

    useEffect(() => {
        watch("mobileNumberOrEmail").length > 0 && watch("password").length > 5 && watch("fullname").length > 0 && watch("username").length > 0 ?
            setDisabled(false) :
            setDisabled(true);
    }, [watch("mobileNumberOrEmail"), watch("password"), watch("fullname"), watch("username")]);

    return (
        <div className="w-full max-w-[350px] h-full">
            <div className="w-full border border-[#dbdbdb] mb-[12px]">
                <FormLogo name="default" />
                <div className="flex items-center justify-center mx-[40px] mb-[10px]">
                    <h4 className="text-center text-base font-semibold text-[#737373]">Sign up to see photos and videos from your friends.</h4>
                </div>
                <div className="flex items-center justify-center">
                    <Button variant="primary" size="sm">
                        <IoLogoFacebook />
                        Log in with Facebook
                    </Button>
                </div>
                <Or />
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input 
                        text="Mobile Number or Email"
                        type="text"
                        name="mobileNumberOrEmail"
                        register={register}
                        validation={{
                            required: "Mobile Number or Email is required.",
                            minLength: {
                                value: 1,
                                message: "Mobile Number or Email includes min 1 character."
                            }
                        }}
                    />
                    <Input 
                        text="Password"
                        type="password"
                        name="password"
                        register={register}
                        validation={{
                            required: "Pasword is required.",
                            minLength: {
                                value: 1,
                                message: "Password includes min 5 character."
                            }
                        }}
                        watch={watch}
                    />
                    <Input 
                        text="Full Name"
                        type="text"
                        name="fullname"
                        register={register}
                        validation={{
                            required: "Full name is required.",
                            minLength: {
                                value: 1,
                                message: "Full name includes min 1 character."
                            }
                        }}
                    />
                    <Input 
                        text="Username"
                        type="text"
                        name="username"
                        register={register}
                        validation={{
                            required: "Username is required.",
                            minLength: {
                                value: 1,
                                message: "Username includes min 1 character."
                            }
                        }}
                    />
                    <div className="mx-[40px] my-[10px] text-center">
                        <span className="text-xs leading-[16px]">
                            People who user our service may have uploaded your contact information to Instagram. <Link href="#" className="text-[#00376b]">Learn More</Link>
                        </span>
                    </div>
                    <div className="mx-[40px] my-[10px] text-center">
                        <span className="text-xs leading-[16px]">
                            By signing up, you agree to our
                            <Link href="#" className="text-[#00376b]"> Terms</Link>,
                            <Link href="#" className="text-[#00376b]"> Privacy Policy</Link>
                            and
                            <Link href="#" className="text-[#00376b]"> Cookies Policy</Link>.
                        </span>
                    </div>
                    <div className="flex items-center justify-center">
                        <Button
                            type="submit"
                            variant="primary"
                            size="sm"
                            disabled={disabled}
                        >
                            Sign up
                        </Button>
                    </div>
                    <div className="mb-[20px]" />
                </form>
            </div>
            <div className="flex items-center justify-center border border-[#dbdbdb] mb-[10px] py-[20px]">
                <div className="flex-col items-center justify-center">
                    <div>
                        <span className="text-sm">
                            Have an account?
                        </span>
                    </div>
                    <div className="pl-1 text-center">
                        <Link href="/" className="text-sm font-semibold text-[0095F6]">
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
                        <Image src="/google-play.png" width={100} height={100} alt="Google Play Store" />
                    </Link>
                    <Link href="#">
                        <Image src="/microsoft.png" width={100} height={100} alt="Microsoft" />
                    </Link>
                </div>
            </div>
        </div>
    );
}