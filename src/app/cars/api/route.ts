// export async function GET(){
//     const cars=await fetch("http://185.69.152.209/carsAPI/v1/cars")
//         .then(res => res.json())
//     return Response.json(cars);
//     console.log(Response.json(cars))
//
// }
export async function GET(request: Request) {

    const { searchParams } = new URL(request.url);

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 5;

    const cars = await fetch(
        `http://185.69.152.209/carsAPI/v1/cars?page=${page}&limit=${limit}`
    ).then(res => res.json());

    return Response.json(cars);
}
