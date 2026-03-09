import {getComments} from "@/services/api.service";
import IComment from "@/models/IComment";
import Link from "next/link";
import {CommentComponent} from "@/components/Comments/comment/CommentComponent";

export const CommentList = async () => {
    const comments = await getComments();
    return (
        <div className={'flex flex-col gap-4 p-2.5'}>
            {comments.map((comment:IComment) => (
<Link key={comment.id} href={`/comments/`+comment.id.toString()} > <CommentComponent comment={comment}/></Link>
            ))
            }
            </div>
    );
};
