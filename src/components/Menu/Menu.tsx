import Link from "next/link";

export const Menu = () => {
    return (
        <>
        <ul className="flex  gap-4 justify-center">
            <li><Link href={'/users'}>Users</Link></li>
                <li><Link href={'/posts'}>Posts</Link></li>
            <li> <Link href={'/comments'}>Comments</Link></li>
        </ul>
        </>
    );
};
