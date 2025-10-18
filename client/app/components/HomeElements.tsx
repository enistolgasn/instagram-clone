"use client";

import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Topbar from "./Topbar";
import Post from "./Post";
import Suggestions from "./Suggestions";
import Stories from "./Stories";
import StoryViewer from "./StoryViewer";

type User = {
    id: number;
    username: string;
    profile_picture: string;
}

type Story = {
    id: string;
    user: number;
    image_src: string;
    content: string;
    is_viewed: boolean;
}

type UserStories = {
    user: User;
    stories: Story[];
}

type PostType = {
    id: number;
    description: string;
    imageSrc: string;
    is_liked: boolean;
    like_count: number;
    comments_count: number;
    comments: any[];
    createdAt: string;
    username: string;
    userImage: string;
    likes: any[];
}

type LoggedUserType = {
    id: string;
    profile_picture: string;
    username: string;
}

type HomeElementsProps = {
    posts: Array<PostType>;
    stories: Array<UserStories>;
    fetchStories: () => void;
    loggedUser: LoggedUserType;
}

export default function HomeElements({ posts, stories, fetchStories, loggedUser }: HomeElementsProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const leftButtonRef = useRef<HTMLDivElement | null>(null);
    const rightButtonRef = useRef<HTMLDivElement | null>(null);
    const [openViewer, setOpenViewer] = useState(false);
    const [activeStoryIndex, setActiveStoryIndex] = useState(0);
    const [viewerIndex, setViewerIndex] = useState(0);
    const [startStoryIndex, setStartStoryIndex] = useState(0);

    useEffect(() => {
        const scrollable = () => {
            if (ref.current) {
                ref.current.scrollLeft > 0 ? leftButtonRef.current?.classList.replace("hidden", "flex") : leftButtonRef.current?.classList.replace("flex", "hidden");
                ref.current.scrollLeft < ref.current.scrollWidth - ref.current.clientWidth ?
                    rightButtonRef.current?.classList.replace("hidden", "flex") :
                    rightButtonRef.current?.classList.replace("flex", "hidden");
            }
        }

        requestAnimationFrame(scrollable);

        if (ref.current) {
            ref.current.addEventListener("scroll", scrollable);
        }

        return () => {
            ref.current?.removeEventListener("scroll", scrollable);
        }
    }, [ref.current]);

    const slideLeft = () => {
        if (ref.current) {
            ref.current.scrollBy({ left: -300, behavior: "smooth" });
        }
    }

    const slideRight = () => {
        if (ref.current) {
            ref.current.scrollBy({ left: 300, behavior: "smooth" });
        }
    }

    return (
        <div className="w-full h-full flex justify-center pt-6">
            <div className="w-full max-w-[630px]">
                <div className="w-full max-w-[630px] px-2">
                    <Topbar />
                </div>
                <div className="relative w-full px-2">
                    <div className="hidden" ref={leftButtonRef}>
                        <Button variant="prevLeft" size="pNone" onClick={slideLeft}>
                            <MdKeyboardArrowLeft className="text-[#737373]" />
                        </Button>
                    </div>
                    {
                        stories.length > 0 && (
                            <div className="relative w-full h-[110px] overflow-x-hidden no-scrollbar" ref={ref}>
                                <div className="absolute top-0 left-0 w-full max-w-[630px] flex items-center gap-x-4">
                                    {
                                        stories.map((story, i) => (
                                            <Stories
                                                key={story.user.id}
                                                story={story}
                                                onClick={() => {
                                                    const firstUnviewed = story.stories.findIndex((s) => !s.is_viewed);
                                                    const storyIndex = firstUnviewed === -1 ? 0 : firstUnviewed
                                                    setActiveStoryIndex(i);
                                                    setViewerIndex(i);
                                                    setOpenViewer(true);
                                                    setStartStoryIndex(storyIndex);
                                                }}
                                            />
                                        ))
                                    }
                                </div>
                            </div>
                        )
                    }
                    <div className="hidden" ref={rightButtonRef}>
                        <Button variant="prevRight" size="pNone" onClick={slideRight}>
                            <MdKeyboardArrowRight className="text-[#737373]" />
                        </Button>
                    </div>
                </div>
                <div className="w-full flex flex-col items-center px-2">
                    {
                        posts.map((post) => (
                            <Post key={post.id} post={post} loggedUser={loggedUser} />
                        ))
                    }
                </div>
            </div>
            <div className="w-full max-w-[320px] xl:block hidden">
                <Suggestions />
            </div>

            <StoryViewer
                storiesList={stories}
                isOpen={openViewer}
                startIndex={viewerIndex}
                onClose={() => {
                    fetchStories();
                    setOpenViewer(false)
                }}
                startStoryIndex={startStoryIndex}
                fetchStories={fetchStories}
            />
        </div>
    );
}