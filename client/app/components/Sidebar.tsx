import { GoHome } from "react-icons/go";
import { IoIosMenu, IoIosSearch } from "react-icons/io";
import { MdOutlineExplore } from "react-icons/md";
import { HiOutlineVideoCamera } from "react-icons/hi";
import { PiMessengerLogo } from "react-icons/pi";
import { AiOutlineHeart } from "react-icons/ai";
import { TbMessageReport, TbSquareRoundedPlus } from "react-icons/tb";
import { FaChartLine, FaThreads } from "react-icons/fa6";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { IoSettingsOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { RiBookmarkLine } from "react-icons/ri";
import { LuSunMedium } from "react-icons/lu";
import SidebarLinks from "./SidebarLinks";
import SidebarLogo from "./SidebarLogo";
import axios from "axios";

type SidebarProps = {
    size: string;
    profilePicture: string;
    username: string;
}

export default function Sidebar({ size, profilePicture, username }: SidebarProps) {
    const handleLogout = async () => {
        const refreshToken = localStorage.getItem("refresh_token");
        const accessToken = localStorage.getItem("access_token");

        if (!refreshToken) {
            console.warn("No refresh token found");
            return;
        }
        
        await axios.post("http://127.0.0.1:8000/api/auth/logout", { refresh_token: refreshToken }, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        }).then(res => {
            if (res.status === 205) {
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh_token");

                window.location.href = "/";
            }
        }).catch(err => console.log(err))
    }

    return (
        <div className={cn(
            size === "default" && "w-full h-full max-w-[77px] xl:max-w-[245px] 2xl:max-w-[335px] hidden md:flex flex-col items-start justify-start",
            size === "sm" && "w-full h-full max-w-[77px] hidden md:flex flex-col items-start justify-start"
        )}>
            <section className={cn(
                size === "default" && "fixed w-full h-full max-w-[77px] xl:max-w-[245px] 2xl:max-w-[335px] hidden md:flex flex-col px-[12px] pt-[8px] pb-[20px] border-r",
                size === "sm" && "w-full h-full max-w-[77px] hidden md:flex flex-col px-[12px] pt-[8px] pb-[20px] border-r"
            )}>
                <div className="mb-[19px] mt-[8px] px-[12px] pt-[25px] pb-[16px]">
                    <SidebarLogo size={size} />
                </div>
                <div className="w-full">
                    <SidebarLinks
                        icon={GoHome}
                        text="Home"
                        href="/home"
                        size={size}
                    />
                    <SidebarLinks
                        icon={IoIosSearch}
                        text="Search"
                        href="/search"
                        size={size}
                    />
                    <SidebarLinks
                        icon={MdOutlineExplore}
                        text="Explore"
                        href="/explore"
                        size={size}
                    />
                    <SidebarLinks
                        icon={HiOutlineVideoCamera}
                        text="Reels"
                        size={size}
                    />
                    <SidebarLinks
                        icon={PiMessengerLogo}
                        text="Messages"
                        href="/home/messages"
                        size={size}
                    />
                    <SidebarLinks
                        icon={AiOutlineHeart}
                        text="Notifications"
                        size={size}
                    />
                    <SidebarLinks
                        icon={TbSquareRoundedPlus}
                        text="Create"
                        size={size}
                        profilePicture={profilePicture}
                        username={username}
                    />
                    <SidebarLinks
                        icon={GoHome}
                        text="Profile"
                        href={`/home/profile/${username}`}
                        profilePicture={profilePicture}
                        size={size}
                    />
                </div>
                <div className="mt-auto w-full">
                    <SidebarLinks
                        icon={FaThreads}
                        text="Threds"
                        size={size}
                    />
                    <DropdownMenu modal={false}>
                        <DropdownMenuTrigger className="w-full cursor-pointer outline-none" asChild>
                            <div className="w-full h-[56px] p-[12px] my-[4px] hover:bg-[#eeeeee] rounded-lg flex items-center justify-start transition-all">
                                <div className="flex items-center justify-start">
                                    <IoIosMenu className="size-8" />
                                    <span className={cn(
                                        size === "default" && "xl:block hidden font-semibold text-md pl-[16px] ",
                                        size === "sm" && "hidden"
                                    )}>
                                        More
                                    </span>
                                </div>
                            </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent side="top" align="start" className="w-[266px]">
                            <DropdownMenuItem className="cursor-pointer p-[16px]">
                                <IoSettingsOutline className="size-5 text-black" />
                                <span className="text-black">Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer p-[16px]">
                                <FaChartLine className="size-5 text-black" />
                                <span className="text-black">Saved</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer p-[16px]">
                                <RiBookmarkLine className="size-5 text-black" />
                                <span className="text-black">Switch appearance</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer p-[16px]">
                                <LuSunMedium className="size-5 text-black" />
                                <span className="text-black">Report a problem</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer p-[16px]">
                                <TbMessageReport className="size-5 text-black" />
                                <span className="text-black">Switch accounts</span>
                            </DropdownMenuItem>
                            <div className="absolute bg-[#eee] w-full h-px inset-x-0" />
                            <DropdownMenuItem className="cursor-pointer p-[16px]">
                                <Button variant="ghost" size="xs" className="text-black font-normal cursor-pointer" onClick={handleLogout}>Log out</Button>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </section>
        </div>
    );
}