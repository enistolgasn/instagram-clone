"use client";

import { useEffect, useState } from "react";
import HomeElements from "../components/HomeElements";
import axios from "axios";

export default function Home() {
    const [loggedUser, setLoggedUser] = useState<any>();
    const [posts, setPosts] = useState([]);
    const [stories, setStories] = useState([]);

    const fetchStories = () => {
        const token = localStorage.getItem("access_token");

        axios.get("http://127.0.0.1:8000/api/stories/story", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            if (res.status === 200) {
                setStories(res.data);
            }
        }).catch(err => console.log(err));
    }

    useEffect(() => {
        const token = localStorage.getItem("access_token");

        axios.get("http://127.0.0.1:8000/api/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setLoggedUser(res.data);
        }).catch(err => console.log(err));

        axios.get("http://127.0.0.1:8000/api/posts/post", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(res => {
            setPosts(res.data);
        }).catch(err => {
            console.error("Posts fetch error", err)
        })

        fetchStories();
    }, []);

    return (
        <HomeElements posts={posts} stories={stories} fetchStories={fetchStories} loggedUser={loggedUser} />
    );
}