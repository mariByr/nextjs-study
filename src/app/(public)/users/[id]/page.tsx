
import {Metadata} from "next";
import {DetailUser} from "@/components/users/detailsUser/DetailUser";

type Props = {
    params: { id: string };
}
export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
    const {id} = await params;

    return {
        title: 'User page  title' + id,
    }
}

const UserPage= async ({params}:Props) => {

    const {id} = await params;
    const idUser:number = Number(id)


    return (
        <div>
            <DetailUser id={idUser}/>
        </div>
    );
};
export default UserPage;
