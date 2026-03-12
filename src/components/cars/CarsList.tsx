import {ICar} from "@/models/ICar";
import {CarComponent} from "@/components/car/CarComponent";

export const CarsList = async () => {
    const cars:ICar[] = await fetch ("http://localhost:3000/cars/api?page=1&limit=5")
    .then(res => res.json())
    return (
        <div>
            {cars?.map((car) =>
                <CarComponent key={car.id} car={car} />
            )}

        </div>
    );
};
//const users = await fetch("http://localhost:3000/users/api").then(res => res.json());
