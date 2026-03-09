import {getPosts} from "@/services/api.service";
import Link from "next/link";
import IPost from "@/models/IPost";
import {PostComponent} from "@/components/posts/postComponent/PostComponent";

export const PostsList = async () => {
    const posts= await getPosts();

    return (

        <div className={'flex flex-col gap-6 p-4'}>
            {
            posts?.map((post:IPost) => (
                <Link className="block" key={post.id} href={`/posts/`+ post.id.toString()}> <PostComponent post={post}/> </Link>
                )
            )
                }

        </div>
    )
};
