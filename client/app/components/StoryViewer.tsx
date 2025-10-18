"use client";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";

type User = {
  id: number;
  username: string;
  profile_picture: string;
};

type Story = {
  id: string;
  image_src: string;
  content: string;
};

type UserStories = {
  user: User;
  stories: Story[];
};

type StoryViewerProps = {
  storiesList: UserStories[];
  isOpen: boolean;
  startIndex: number;
  onClose: () => void;
  startStoryIndex: number;
  fetchStories: () => void;
};

export default function StoryViewer({ storiesList, isOpen, startIndex, onClose, startStoryIndex, fetchStories }: StoryViewerProps) {
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  async function markAsViewed(storyId: string) {
    const token = localStorage.getItem("access_token");

    try {
      await axios.post("http://127.0.0.1:8000/api/stories/story/view", { storyId }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    if (isOpen) {
      setCurrentUserIndex(startIndex);
      setCurrentStoryIndex(startStoryIndex);
      setProgress(0);
    }
  }, [isOpen, startIndex]);

  const currentUserStories = storiesList[currentUserIndex] ?? null;
  const stories = currentUserStories?.stories ?? [];
  const user = currentUserStories?.user ?? null;

  useEffect(() => {
    if (!isOpen || !currentUserStories) return;

    if (stories[currentStoryIndex]) {
      markAsViewed(stories[currentStoryIndex].id);
    }

    setProgress(0);
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + (100 / (3000 / 50)), 100));
    }, 50);

    const storyInterval = setTimeout(() => {
      if (currentStoryIndex < stories.length - 1) {
        setCurrentStoryIndex((prev) => prev + 1);
      } else if (currentUserIndex < storiesList.length - 1) {
        setCurrentUserIndex((prev) => prev + 1);
        setCurrentStoryIndex(0);
      } else {
        fetchStories();
        onClose();
      }
    }, 3000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(storyInterval);
    };
  }, [isOpen, currentUserStories, currentStoryIndex, currentUserIndex, storiesList, onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="min-w-screen min-h-screen bg-[#333] rounded-none outline-none border-none flex items-center justify-center">
        <DialogTitle className="hidden" />
        {currentUserStories && user && stories.length > 0 && (
          <div className="w-[500px] h-[900px] relative">
            <div className="w-full absolute p-4">
              <div className="flex gap-x-1">
                {stories.map((_, i) => (
                  <Progress
                    key={i}
                    value={i < currentStoryIndex ? 100 : i === currentStoryIndex ? progress : 0}
                    className="mb-2 h-[3px] text-white bg-white/35"
                  />
                ))}
              </div>
              <div className="w-full flex items-center gap-x-2">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={user.profile_picture} className="w-10 h-10" />
                </Avatar>
                <span>{user.username}</span>
              </div>
            </div>
            <Image
              src={`/${stories[currentStoryIndex].image_src}`}
              alt="Story"
              width={500}
              height={900}
              className="rounded-lg object-cover"
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
