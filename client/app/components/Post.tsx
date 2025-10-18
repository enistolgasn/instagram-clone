import PostFooter from "./PostFooter";
import PostHeader from "./PostHeader";
import PostImage from "./PostImage";

type LoggedUserType = {
    id: string;
    profile_picture: string;
    username: string;
}

type PostProps = {
    post: any;
    loggedUser: LoggedUserType;
}

export default function Post({ post, loggedUser }: PostProps) {
    const { id, comments, comments_count, created_at, description, image_src, like_count, likes, user_image, username, is_liked } = post

    return (
        <div className="w-full max-w-[470px] mt-10">
            <PostHeader username={username} userImage={user_image} createdAt={created_at} />
            <PostImage imageSrc={image_src} />
            <PostFooter
                postId={id}
                like_count={like_count}
                likes={likes}
                comments_count={comments_count}
                comments={comments}
                description={description}
                username={username}
                isLiked={is_liked}
                userImage={user_image}
                loggedUser={loggedUser}
            />
        </div>
    );
}