'use server'



import {carSchema} from "@/lib/schema";

export const saveCar = async (formData:FormData) => {
    const car ={
    brand : formData.get('brand'),
    price : Number(formData.get('price') as string),
    year: Number(formData.get('year') as string)

}
console.log(car)
    //перевірка обєкта перед відправкою
    const chekedCar=carSchema.safeParse(car)
    if(!chekedCar.success){console.log('error')
        return ;

    }
   const res=await fetch('http://185.69.152.209/carsAPI/v1/cars', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        ////витягуємо дату з обєкта safeParse бо він складається з {
        //         "success": true,
        //         "data": {}}
        body: JSON.stringify(chekedCar.data)
    });
    console.log(res.status);
}
