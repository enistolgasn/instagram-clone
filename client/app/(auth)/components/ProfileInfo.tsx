import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import FormLogo from "./FormLogo";
import Link from "next/link";
import Image from "next/image";
import ProfileInfoSelectBox from "./ProfileInfoSelectBox";
import axios from "axios";
import { useRouter } from "next/navigation";

type ProfileInfoProps = {
    onNext: () => void;
    onBack: () => void;
    data?: any;
}

export default function ProfileInfo({ onNext, onBack, data }: ProfileInfoProps) {
    const router = useRouter();
    const [disabled, setDisabled] = useState(true);
    const date = new Date();

    const { register, handleSubmit, watch, formState: { errors } } = useForm<FieldValues>({
        defaultValues: {
            mobileNumberOrEmail: data["mobileNumberOrEmail"],
            password: data["password"],
            fullname: data["fullname"],
            username: data["username"],
            month: date.getMonth() + 1,
            day: date.getDate(),
            year: date.getFullYear()
        }
    });

    const onSubmit: SubmitHandler<FieldValues> = (data: any) => {
        onNext();

        const birthday = `${data["year"]}-${data["month"]}-${data["day"]}`;

        const request = {
            "email": data["mobileNumberOrEmail"],
            "password": data["password"],
            "fullname": data["fullname"],
            "username": data["username"],
            "birthday": birthday
        }

        axios.post("http://127.0.0.1:8000/api/auth/register", request).then(res => {
            if (res.status === 201) {
                console.log("User is Created");
                console.log(res);
                router.push("/");
            }
        }).catch(e => console.log(e));
    }

    useEffect(() => {
        watch("month") === date.getMonth() + 1 && watch("year") === date.getFullYear() && watch("day") === date.getDate() ? setDisabled(true) : setDisabled(false);
    }, [watch("month"), watch("year"), watch("day")]);

    return (
        <div className="w-full h-full flex items-center justify-center">
            <div className="w-full max-w-[350px] flex-col items-center justify-center">
                <div className="w-full flex-col items-center justify-center border border-[#dbdbdb] mb-[12px]">
                    <FormLogo name="second-logo" />
                    <div className="mx-[20px] my-[10px] flex flex-col items-center justify-center">
                        <span className="text-sm text-center">
                            This won't be a part of your public profile.
                        </span>
                        <div className="text-sm text-center">
                            <Link href="#" className="text-sm text-center">
                                Why do I need to provide my birthday?
                            </Link>
                        </div>
                    </div>
                    <div className="w-full flex flex-col items-center justify-center">
                        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
                            <div className="flex items-center justify-center gap-x-2">
                                <ProfileInfoSelectBox
                                    register={register}
                                    watch={watch}
                                    name="month"
                                />
                                <ProfileInfoSelectBox 
                                    register={register}
                                    watch={watch}
                                    name="day"
                                />
                                <ProfileInfoSelectBox 
                                    register={register}
                                    watch={watch}
                                    name="year"
                                />
                            </div>
                            <div className="flex items-center justify-center">
                                <span className="text-sm text-[#737373]">You need to enter the date you were born</span>
                            </div>
                            <div className="mx-[20px] my-[10px]">
                                <p className="text-sm text-center text-[#737373]">
                                    Use your own birthday, even if this account is for a buisness, a pet, or something else
                                </p>
                            </div>
                            <div className="flex items-center justify-center">
                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="sm"
                                    disabled={disabled}
                                >  
                                    Next
                                </Button>
                            </div>
                            <div className="flex items-center justify-center mt-[2]">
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
                        <div className="mb-4" />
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
                        <span>Get the app</span>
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