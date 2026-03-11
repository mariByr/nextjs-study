'use server'



export const saveCar = async (formData:FormData) => {
    const car ={
    brand : formData.get('brand'),
    price : Number(formData.get('price') as string),
    year: Number(formData.get('year') as string)

}
console.log(car)
    await fetch('http://185.69.152.209/carsAPI/v1/cars', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(car)
    });
}
