"use client";

import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react"
import Sidebar from "../components/Sidebar";
import axios from "axios";

type UserInfo = {
    username: string;
    profile_picture: string;
}

type LayoutProps = {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [token, setToken] = useState(false);
    const [loggedUser, setLoggedUser] = useState<UserInfo>({
        username: "",
        profile_picture: ""
    });

    useEffect(() => {
        const token = localStorage.getItem("access_token");

        if (!token) return;

        axios.get(`http://127.0.0.1:8000/api/auth/me`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            if (res.status === 200) {
                setLoggedUser(res.data);
            }
        }).catch(err => {
            console.log(err);
        })
    }, []);

    useEffect(() => {
        const acessToken = localStorage.getItem("access_token");
        const refreshToken = localStorage.getItem("refresh_token");

        if (!acessToken) {
            setToken(false);
            router.push("/");
        }

        axios.post("http://127.0.0.1:8000/api/auth/verify", {
            token: acessToken,
        }).then(() => {
            setToken(true);
        }).catch(() => {
            if (refreshToken) {
                axios.post("http://127.0.0.1:8000/api/auth/refresh", {
                    refresh: refreshToken
                }).then(res => {
                    const newAccessToken = res.data.access;
                    const newRefreshToken = res.data.refresh;

                    if (newAccessToken && newRefreshToken) {
                        localStorage.setItem("access_token", newAccessToken);
                        localStorage.setItem("refresh_token", newRefreshToken);
                        setToken(true);
                    } else {
                        localStorage.removeItem("access_token");
                        localStorage.removeItem("refresh_token");
                        setToken(false);
                        router.push("/");
                    }
                }).catch(() => {
                    localStorage.removeItem("access_token");
                    localStorage.removeItem("refresh_token");
                    setToken(false);
                    router.push("/");
                })
            } else {
                localStorage.removeItem("access_token");
                setToken(false);
                router.push("/");
            }
        })
    }, [router]);

    if (token === null) {
        return (
            <p>Loading...</p>
        );
    }

    const { username, profile_picture } = loggedUser;

    if (token === false) {
        return <p>Redirecting...</p>
    }

    return (
        <main className="w-full h-full flex items-center overflow-x-hidden">
            <Sidebar size={pathname === "/home/messages" ? "sm" : "default"} profilePicture={profile_picture} username={username} />
            {children}
        </main>
    );
}