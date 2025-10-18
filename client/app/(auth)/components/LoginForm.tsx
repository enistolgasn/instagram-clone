"use client";

import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { FaFacebook } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import Input from "./Input";
import Link from "next/link";
import axios from "axios";
import Or from "./Or";

export default function LoginForm() {
    const [disabled, setDisabled] = useState(true);
    const router = useRouter();

    const { register, handleSubmit, watch, formState: { errors } } = useForm<FieldValues>({
        defaultValues: {
            username: "",
            password: ""
        }
    });

    const onSubmit: SubmitHandler<FieldValues> = (data: any) => {
        console.log(data);

        axios.post("http://127.0.0.1:8000/api/auth/login", data).then(res => {
            if (res.status === 200) {
                console.log("Logged In");
                console.log(res.data);
                localStorage.setItem("access_token", res.data["access"]);
                localStorage.setItem("refresh_token", res.data["refresh"]);
                router.push("/home");
            }
        }).catch(e => console.log(e));
    }

    useEffect(() => {
        watch("username").length > 0 && watch("password").length > 5 ? setDisabled(false) : setDisabled(true);
    }, [watch("username"), watch("password")]);

    return (
        <div className="w-full max-w-[350px] flex-col items-center justify-center">
            <div className="w-full flex-col items-center justify-center mb-[12px]">
                <div className="w-full flex flex-col items-center justify-center">
                    <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
                        <Input
                            text="Phone number, username, or email"
                            type="text"
                            name="username"
                            register={register}
                            validation={{
                                required: "Username is required",
                                minLength: {
                                    value: 1,
                                    message: "This field is include minimum 1 characters"
                                }
                            }}
                        />
                        <Input
                            text="Password"
                            type="password"
                            name="password"
                            watch={watch}
                            register={register}
                            validation={{
                                required: "Password is required",
                                minLength: {
                                    value: 5,
                                    message: "This field is include minimum 5 characters"
                                }
                            }}
                        />
                        <div className="w-full flex items-center justify-center">
                            <Button
                                type="submit"
                                variant="primary"
                                size="sm"
                                disabled={disabled}
                            >
                                Login
                            </Button>
                        </div>
                        <Or />
                        <div className="flex items-center justify-center my-[8px]">
                            <Button variant="second">
                                <FaFacebook className="size-5.5" />
                                Log in with Facebook
                            </Button>
                        </div>
                    </form>
                    <div className="my-[12px]">
                        <button type="button" className="text-sm font-semibold cursor-pointer text-[#00376B]">
                            Forgot Password?
                        </button>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center mb-[10px] py-[20px]">
                <div className="flex-col items-center justify-center">
                    <div>
                        <span className="text-sm">
                            Don't have an account? <Link href="/signup" className="text-sm font-semibold text-[#0095F6]">
                                Sign up</Link>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}