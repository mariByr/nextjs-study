import React from 'react';
import {CarsList} from "@/components/cars/CarsList";


type Props = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const Homepage = async({searchParams}:Props) => {
    const params = await searchParams

    return (
        <div>
           <CarsList searchParams={params}/>

        </div>
    );
};

export default Homepage;
