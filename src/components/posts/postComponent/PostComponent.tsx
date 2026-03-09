import IPost from "@/models/IPost";

interface PostComponentProps {
    post: IPost
}

export const PostComponent = ({post}: PostComponentProps) => {
    return (
        <>
            <p>{post.id}-----{post.body}</p>
        </>
    );
};
