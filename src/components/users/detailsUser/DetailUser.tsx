import {getUserById} from "@/services/api.service";

type Props={
    id:number
}
export const DetailUser= async({id}:Props) => {
    const userId=await getUserById(id)

    return (
        <div>
            <h2>{userId.name}</h2>
            <p>{userId.username}</p>
            <p>{userId.email}</p>
            <p>{userId.phone}</p>
            <p>{userId.website}</p>

        </div>
    );
};
