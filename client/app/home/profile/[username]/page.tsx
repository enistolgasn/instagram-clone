"use client";

import { use } from "react";
import { useEffect, useState } from "react";
import Footer from "@/app/(auth)/components/Footer";
import ProfileHeader from "../components/ProfileHeader";
import ProfileMenu from "../components/ProfileMenu";
import axios from "axios";
import NotFound from "@/app/components/NotFound";
import IsPrivatePage from "@/app/components/IsPrivatePage";

type ProfileProps = {
    params: Promise<{ username: string }>
}

type FollowStatus = {
    follow_status: "none" | "pending" | "following"
}

export default function Profile({ params }: ProfileProps) {
    const { username } = use(params);
    const [user, setUser] = useState<any>(null);
    const [loggedUser, setLoggedUser] = useState<any>()
    const [loading, setLoading] = useState(true);
    const [followStatus, setFollowStatus] = useState<FollowStatus>({
        follow_status: "none"
    });
    const [isPrivate, setIsPrivate] = useState(false);

    const fetchProfile = () => {
        const token = localStorage.getItem("access_token");

        axios.get(`http://127.0.0.1:8000/api/profile/${username}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
        }).then((res) => {
            if (res.status === 200) {
                setUser(res.data);
                setIsPrivate(false);
            }
        }).catch((err) => {
            if (err.response && err.response.status === 404) {
                setUser(null);
            } else if (err.response && err.response.status === 403) {
                setUser(err.response.data);
                setIsPrivate(true);
            }
        }).finally(() => {
            setLoading(false);
        });
    }

    useEffect(() => {
        const token = localStorage.getItem("access_token");

        axios.get("http://127.0.0.1:8000/api/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setLoggedUser(res.data);
        }).catch(err => {
            console.log(err);
        });

        axios.get(`http://127.0.0.1:8000/api/follows/status/${username}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setFollowStatus(res.data);
        }).catch(err => {
            console.log(err);
        });

        fetchProfile();
    }, []);

    if (loading) return <p>Loading...</p>
    if (!user) return <NotFound />

    console.log(loggedUser);

    const { posts_user } = user;
    const { follow_status } = followStatus
    const isOwnProfile: boolean = loggedUser.username === username;

    return (
        <div className="w-full h-full flex flex-col items-center md:ml-5 md:px-20">
            <ProfileHeader
                user={user}
                isOwnProfile={isOwnProfile}
                followStatus={follow_status}
                isPrivate={isPrivate}
                onRefreshProfile={fetchProfile}
            />
            {
                isPrivate ? (
                    <IsPrivatePage />
                ) : (
                    <ProfileMenu user_posts={posts_user} isOwnProfile={isOwnProfile} loggedUser={loggedUser} />
                )
            }
            <div className="mt-auto md:block hidden">
                <Footer />
            </div>
        </div>
    );
}