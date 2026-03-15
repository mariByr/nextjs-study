"use client";
import {useForm} from "react-hook-form";
import {ICar} from "@/models/ICar";
import {joiResolver} from "@hookform/resolvers/joi";
import {carValidator} from "@/validators/validator";
import React from "react";
import './createCar.css'
export const CreateCar = () => {const{register,handleSubmit,reset,formState:{errors}}=useForm<ICar>({mode:'all',
        resolver:joiResolver(carValidator)
    }
)
    const onSubmit=async(data:ICar)=>{
        const response=await fetch('http://185.69.152.209/carsAPI/v1/cars',{
            method:'POST',
            body:JSON.stringify(data),
            headers:{'Content-Type':'application/json'},
        })
        //для автоматичного очищення форми якщо все ок
        if(response.ok){
            reset();
        }
    }
    return (
            <div>
                <form  className={'form'} onSubmit={handleSubmit(onSubmit)}>
                    <div className={'form-group'}>
                        <label htmlFor="brand"> brand</label>
                        <input id={'brand'} type="text" placeholder={'enter brand'} {...register('brand')}/>
                        <div className='errors-method'>{errors.brand?.message}</div>
                    </div>
                    <div className={'form-group'}>
                        <label htmlFor="{'price'}">Price</label>
                        <input id={'price'} type="number" placeholder={'Enter price'} {...register('price')}/>
                        <div className='errors-method'>{errors.price?.message}</div>
                    </div>
                    <div className={'form-group'}>
                        <label htmlFor="{'year'}">Year</label>
                        <input id={'year'} type="number" placeholder={'Enter year'} {...register('year')}/>
                        <div  className="errors-method">{errors.year?.message}</div>
                    </div>
                    <button type="submit">Save</button>
                </form>
            </div>

    );
};
