import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod'; 
import { toast } from '../ui/toast';

const schema=z.object({
    name: z.string().min(3, "Name must be atleast 3 characters").max(8, "Name must not be more 8 character"),
    email: z.email("Invalid email"),
    feedback: z.string().min(10, "Message must contain atleast 10 characters"),
    phone:z.string().optional(),
});

export default function Form() {
    useEffect(() => {
        console.log("Hello world");
    });

    const {register, reset, handleSubmit, formState: {errors}, } = useForm ({resolver: zodResolver(schema),

    });
    const SubmitFn = (data) => {
        console.log(data);
        toast.add({
            title: "Sucess !!",
            description: `Hello ${data.name}, your message has been sent sucessfully`,
        });
        reset();
    };
  return (
    <section className='flex flex-col lg:flex-row justify-center items-center  gap-10 lg:p-20 py-5'>
        <div className='text-center lg:w-[30%] '>
            <h1 className='font-medium text-2xl md:text-5xl mb-3'>Get In Touch</h1>
            <p className='text-[17px] font-medium md:px-3 '>Feel free to contact us and we'll get back to you as soon as we can. We're here to help you with any questions or support you need.</p>
           
        </div>
        <div className='flex flex-col'>
            <form onSubmit={handleSubmit(SubmitFn)} action="" className=' bg-[#979b98] flex-1 w-full px-6 py-8 rounded-sm space-y-5 '>
                <div className='dark:text-black'>
                <label htmlFor="">Name</label>
                <input className='border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw] ' type="text" placeholder='Enter your name' {...register("name")}/>
                 {errors.name && <p className='errorMsg'>
                {errors.name.message}</p>}
                </div>
                <div className='dark:text-black'>
                    <label htmlFor="">Email Address</label>
                    <input className='border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw]' type="text" placeholder='Enter your email'{...register("email")}/>
                     {errors.email && <p className='errorMsg'>
                {errors.email.message}</p>}
                </div>
                        <div className='dark:text-black'>
                            <label htmlFor="">Phone No</label>
                            <input className='border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw]' type="text" placeholder='+234' {...register("phone")} />
                        </div>

                <div className='dark:text-black'>
                    <label htmlFor="">Leave a Message</label>
                    <textarea name="" id="" placeholder='Message' {...register("feedback")}></textarea>
                     {errors.feedback && <p className='errorMsg'>
                {errors.feedback.message}</p>}
                </div>
                <button type='submit' className=' text-white  bg-[#16a362] px-4 py-2 rounded-md'>Send Message</button>
            </form>
            </div>      
    </section>
  )
}
