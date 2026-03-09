import {IUser} from "@/models/IUser";
import IComment from "@/models/IComment";
import IPost from "@/models/IPost";

const baseUrl='https://jsonplaceholder.typicode.com'

export const getUsers=async():Promise<IUser[]> => {
    const response = await fetch(baseUrl+'/users',)
    return  response.json()
};

 export const getComments=async ():Promise<IComment[]> =>{
const response= await fetch (baseUrl+"/comments")
    return response.json()
}

export const getPosts=async ():Promise<IPost[]> =>{
     const response= await fetch (baseUrl+'/posts')
    return response.json()
}

export const getUserById=async (id:number ):Promise<IUser> =>{
     const userById= await fetch (baseUrl+'/users/'+id).
    then(value => value.json());
     return userById;
}
