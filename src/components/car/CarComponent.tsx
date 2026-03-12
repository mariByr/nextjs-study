import {ICar} from "@/models/ICar";

interface CarComponentProps {
    car: ICar
}

export const CarComponent = ({car:{brand,price,year}}: CarComponentProps) => {
    return (
        <div>
            <p>brand:{brand}--price:{price}---year:{year}</p>

        </div>
    );
};
