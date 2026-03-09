import {getUsers} from "@/services/api.service";
import Link from "next/link";
import {UserCard} from "@/components/users/userCard/UserCard";

export const UserList =async () => {
    const users = await getUsers();

    return (
                <div className={'flex flex-col gap-6 p-4'}>
                    {users.map(user => <Link key={user.id} href={'users/'+user.id.toString()}><UserCard user={user}/> </Link>)}
          
        </div>
    );
};
