import {ICar} from "@/models/ICar";
import './style.css'
import {CarComponent} from "@/components/car/CarComponent";
import {Pagination} from "@/components/Pagination";

type Props = {
    searchParams: { [key: string]: string | string[] | undefined }
}

export const CarsList = async ({searchParams}:Props) => {
    const cars:ICar[] = await fetch ("http://localhost:3000/cars/api",{cache: "no-cache"})
    .then(res => res.json())
    const params =  searchParams;
    const page = Number(params.page) || 1;
    const carsPerPage = 12;

    const start = (page - 1) * carsPerPage;
    const end = start + carsPerPage;

    const carsForPage = cars.slice(start, end);

    const totalPages = Math.ceil(cars.length / carsPerPage);
    return(
        <div>
        <div className="cars-container">

            {carsForPage.map(car => (
                <CarComponent key={car.id} car={car}/>
            ))}
        </div>
            <Pagination totalPages={totalPages} currentPage={page}/>

        </div>
    );
}
