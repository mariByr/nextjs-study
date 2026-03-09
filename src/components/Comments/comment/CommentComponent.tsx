import IComment from "@/models/IComment";

interface CommentComponentProps {
    comment: IComment
}

export const CommentComponent = ({comment}: CommentComponentProps) => {
    return (
        <div>{comment.id}-----{comment.body}</div>
    );
};
