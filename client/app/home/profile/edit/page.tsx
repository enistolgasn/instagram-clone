"use client";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useEffect, useRef, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import axios from "axios";

type UserDetails = {
    username: string;
    fullname: string;
    bio: string;
    profile_picture: string;
    is_private: boolean;
}

export default function Edit() {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const token = localStorage.getItem("access_token");
    const [userDetails, setUserDetails] = useState<UserDetails>({
        username: "",
        fullname: "",
        bio: "",
        profile_picture: "",
        is_private: false
    });
    const [isPrivate, setIsPrivate] = useState<boolean>(false);
    const [bio, setBio] = useState<string | null>("");

    if (!token) return;

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/profile", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            if (res.status === 200) {
                setUserDetails(res.data);
                setIsPrivate(res.data.is_private);
                setBio(res.data.bio);
            }
        }).catch(err => {
            console.log(err)
        });
    }, []);

    const { username, fullname, profile_picture } = userDetails;

    const openFileInput = () => {
        inputRef.current?.click();
    }

    const { register, handleSubmit } = useForm<FieldValues>({
        defaultValues: {
            file: Object,
            profile_picture: "",
            bio: "",
            is_private: Boolean
        }
    });

    const onSubmit: SubmitHandler<FieldValues> = (data: any) => {
        const token = localStorage.getItem("access_token");

        const file = data.file?.[0];
        const formData = new FormData();

        if (file) {
            formData.append("file", file);
            formData.append("profile_picture", file.name);
        }

        formData.append("bio", data.bio);
        formData.append("is_private", isPrivate ? "1" : "0");

        axios.patch(`http://127.0.0.1:8000/api/profile`, formData, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            }
        }).then(res => {
            if (res.status === 200) {
                console.log("Profile Update is Successfully.");
                window.location.reload();
            }
        }).catch(err => {
            console.log(err);
        });
    }

    console.log(bio);

    return (
        <div className="w-full flex flex-col items-center gap-y-6">
            <div className="w-full max-w-[595px] flex justify-start">
                <h1 className="text-xl font-bold">Edit Profile</h1>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col items-center gap-y-6">
                <div className="flex justify-between w-full max-w-[600px] bg-[#dbdbdb] p-4 rounded-2xl">
                    <div className="flex items-center gap-x-3">
                        <div>
                            <Avatar className="w-[50px] h-[50px]">
                                <AvatarImage src={`/${profile_picture}`} className="w-[50px] h-[50px] bg-gradient-to-br" />
                            </Avatar>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-semibold">{username}</span>
                            <span className="text-sm">{fullname}</span>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <Button variant="smPrimary" className="m-0" type="button" onClick={() => openFileInput()}>Change photo</Button>
                        <input
                            {...register("file")}
                            type="file"
                            name="file"
                            className="hidden"
                            ref={e => {
                                register("file").ref(e);
                                inputRef.current = e;
                            }}
                        />
                    </div>
                </div>
                <div className="w-full max-w-[595px]">
                    <h1 className="font-semibold mb-3">Bio</h1>
                    <textarea
                        {...register("bio")}
                        name="bio"
                        placeholder="Bio"
                        value={bio ?? ""}
                        onChange={e => setBio(e.target.value)}
                        className="w-full border border-gray-400 outline-none py-2 px-4 rounded-lg resize-none"
                    />
                </div>
                <div className="w-full max-w-[595px]">
                    <h1 className="font-semibold mb-3">Account privacy</h1>
                    <div className="flex items-center justify-between border border-gray-400 p-5 rounded-2xl">
                        <span>Private account</span>
                        <div className="flex items-center space-x-2">
                            <Switch
                                checked={isPrivate}
                                onCheckedChange={(checked) => setIsPrivate(checked)}
                                id="airplane-mode"
                                className="cursor-pointer"
                            />
                        </div>
                    </div>
                </div>
                <div className="w-full max-w-[595px] flex justify-start">
                    <Button type="submit" variant="primary" className="mx-0">Submit</Button>
                </div>
            </form>
        </div>
    );
}