"use client";

import { ReactNode, useEffect, useState } from "react";
import MessagesSidebar from "./components/MessagesSidebar";
import axios from "axios";

type LayoutProps = {
    children: ReactNode;
}

type LoggedUserType = {
    id: number;
    username: string;
}

export default function Layout({ children }: LayoutProps) {
    const [loggedUser, setLoggedUser] = useState<LoggedUserType>();
    const [userMessages, setUserMessages] = useState<Array<Object>>([]);

    useEffect(() => {
        const token = localStorage.getItem("access_token");

        axios.get("http://127.0.0.1:8000/api/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            if (res.status === 200) {
                setLoggedUser(res.data);
            }
        }).catch(err => console.log(err));

        axios.get("http://127.0.0.1:8000/api/chat/user_conversations", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            if (res.status === 200) {
                setUserMessages(res.data);
            }
        }).catch(err => console.log(err));
    }, []);

    return (
        <div className="w-full h-full flex items-center">
            {
                loggedUser && (
                    <MessagesSidebar loggedUser={loggedUser} userMessages={userMessages} />
                )
            }
            {children}
        </div>
    );
}