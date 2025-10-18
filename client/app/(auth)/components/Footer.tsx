import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full flex-col items-center justify-center mb-4">
            <div className="w-full flex items-center justify-center">
                <ul className="w-[935px] flex flex-wrap items-center justify-center gap-x-4 px-[20px]">
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Meta</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">About</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Blog</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Jobs</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Help</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">API</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Privacy</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Terms</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Locations</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Instagram Lite</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Threads</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Contact Uploading & Non-Users</li>                    
                    </Link>
                    <Link href="#">
                        <li className="text-xs hover:underline py-2">Meta Verified</li>                    
                    </Link>
                </ul>
            </div> 
            <div className="flex items-center justify-center mt-[10px] gap-x-2"> 
                <div>
                    <select name="language" id="lang" className="text-sm">
                        <option value="en">English</option>
                    </select>
                </div>
                <div>
                    <span className="text-xs">© 2025 Instagram from Meta</span>
                </div>
            </div>
        </footer>
    );
}