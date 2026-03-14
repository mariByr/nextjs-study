import {ICar} from "@/models/ICar";

interface CarComponentProps {
    car: ICar
}

export const CarComponent = ({car:{brand,price,year}}: CarComponentProps) => {
    return (
        <div className="car"style={{border:'1px solid black',
        padding:'10px'} }>
            <p>brand:{brand}</p>
            <p>price:{price}</p>
            <p>year:{year}</p>
        </div>
    );
};
