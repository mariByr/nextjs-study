import {IUser} from "@/models/IUser";
import {FC} from "react";

interface UserCardProps {
    user: IUser
}

export const UserCard:FC< UserCardProps> = ({user})=> {
    return (
        <div>
<p>{user.name}</p>
            <p>{user.email}</p>

        </div>
    );
};
