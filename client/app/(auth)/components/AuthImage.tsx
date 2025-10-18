import Image from "next/image";

export default function AuthImage() {
    return (
        <div className="md:block hidden">
            <Image src="/auth-image.png" alt="Authentication Page Image" width={500} height={500} />
        </div>
    );
}