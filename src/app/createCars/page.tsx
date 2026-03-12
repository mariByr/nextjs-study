import React from 'react';
import {saveCar} from "@/server-actions/serverActions";

const createCarsPage = () => {
    return (
        <div>

            <form action={saveCar}>
                <input  type="text" name={'brand'} placeholder={'Enter brand'}/>
                <input type="number" name={'price'} placeholder={'Enter price'}/>
                <input type="number" name={'year'} placeholder={'Enter year'}/>
                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default createCarsPage;
