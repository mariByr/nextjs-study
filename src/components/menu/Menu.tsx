import React from 'react';
import Link from "next/link";

const Menu = () => {
    return (
        <div>
            <ul>
                <li>
                    <Link href='/cars'>Cars</Link>
                </li>
                <li> <Link href='/createCars'> Create new cars</Link></li>
            </ul>
        </div>
    );
};

export default Menu;
