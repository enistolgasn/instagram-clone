import Image from "next/image";

type PostImageProps = {
    imageSrc: string;
}

export default function PostImage({ imageSrc }: PostImageProps) {
    return (
        <div className="w-full max-w-[470px]">
            <Image src={`/${imageSrc}`} width={470} height={560} alt="Post Image" className="md:w-[470px] md:h-[570px] w-auto h-auto border rounded-sm" />
        </div>
    );
}