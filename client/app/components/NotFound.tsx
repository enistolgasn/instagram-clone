import Link from "next/link";

export default function NotFound() {
    return (
        <div className="w-full h-screen flex flex-col items-center justify-center p-10">
            <h1 className="text-2xl font-semibold">Sorry, this page isn't available.</h1>
            <span className="mt-10 mb-5">
                The link you followed may be broken, or the page may have been removed. <Link href="/home" className="text-[#4150f7]">Go back to Instagram.</Link>
            </span>
        </div>
    );
}