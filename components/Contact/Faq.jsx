import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa6'
 import { RxCross2 } from "react-icons/rx";

const Faq = () => {
    const [openId, setOpenId] = useState(null);

    const handleToggle = (id) => {
        if(openId===id) {
            setOpenId(null);
        } else setOpenId(id);
    }
    const FAQS = [
        {
            id: 1,
            question: "What is CareKonect?",
            answer: "CareKonect is a healthcare service platform designed to connect patients with top-tier healthcare providers, offering services like patient-provider matching, appointment scheduling, and telehealth consultations",
        },
        {
            id: 2,
            question: "Is CareKonect available in my area?",
            answer: "CareKonect is continously expanding its network. To check if our services are available in your area, please enter your location where required",
        },
        {
            id: 3,
            question: "Will I recieve reminders for my appointments?",
            answer: "Yes, CareKonect sends email and SMS reminders to ensure you don't miss your appointments.",
        },
        {
            id: 4,
            question: "What is telehealth, and how does it work with CareKonect?",
            answer: "Telehealth allows you to have virtual consultations with healthcare providers using video conferencing",
        },
        {
            id: 5,
            question: "Will my medical information be shared with anyone?",
            answer: "Your medical information is confidential and will only be shared with your healthcare provider. We do not share your information with third parties without your explicit consent.",
        },
        {
            id: 6,
            question: "How do I pay for services on CareKonect?",
            answer: "Payments can be made through our secure online payment system using a credit card or other available payment methods.",
        },
    ]
  return (
    <section className=' md:h-screen lg:flex  gap-20'>
    <div className='flex flex-col justify-center md:items-start gap-3 md:w-[70%] md:pl-30'>
        <p className='text-green-800 text-[20px] md:text-[13px] text-center mt-4'>Got Questions</p>
        <h1 className='md:text-5xl text-center text-[27px] font-bold text-gray-700'>Frequently Asked Questions</h1>
        <p className='text-green-800 text-[13px] px-3 text-justify'>Still have questions that aren't covered? visit our help desk today and get the answers you need.</p>
        <button className='bg-green-600 md:w-[20vw] py-4 w-[80vw] ml-9 mt-3  text-white text-[15px] rounded-[5px]'>Contact Our Help Desk</button>
        </div>
        <div className='flex flex-col w-full pl-3 md:mx-6 pr-4 py-10 my-5 space-y-18 '>
        {FAQS.map((f, id) => (
            <div  className='border-b' key={id}> 
            <div onClick={() => handleToggle (f.id)} className='flex justify-between py-3'>
                <p className='font-medium '>
                    {f.question}  </p> {openId === f.id ? <RxCross2 /> :  <FaPlus /> }
                    
                </div>
                {openId === f.id && (  <div className="pt-5  text-sm text-gray-800">{f.answer}</div>)}
            </div>
        ))}
    </div>
</section>























    // <section className='h-screen flex space-x-30'>
    //   <div className='flex flex-col items-start justify-center ml-30 w-[35%] gap-4'>
    //     <p className='text-green-800 text-[13px] text-left'>Got questions?</p>
    //     <h1 className='text-5xl font-bold text-gray-700'>Frequently Asked Questions</h1>
    //     <p className='text-green-800 text-[13px]'>Still have questions that aren't covered? visit our help desk today and get the answers you need.</p>
    //     <button className='bg-green-500 w-[20vw] py-4 text-white text-[13px] rounded-[5px]'>Contact our Help Desk</button>
    //   </div>
      
    //   <div className='flex flex-col justify-between mb-15'>
    //   <div className='border-b w-[50vw] py-6 border-black h-fit flex justify-between pr-3'> 
    //     <p className='font-medium'>What is CareKonnet?</p>
    //     <FaPlus />
    //   </div>
    //   <div className='border-b w-[50vw] py-6 border-black h-fit flex justify-between pr-3'> 
    //     <p className='font-medium'>Is CareKonect available in my area?</p>
    //     <FaPlus />
    //   </div>
    //   <div className='border-b w-[50vw] py-6 border-black h-fit flex justify-between pr-3'> 
    //     <p className='font-medium'>Will I recieve reminders for my appointments?</p>
    //     <FaPlus />
    //   </div>
    //   <div className='border-b w-[50vw] py-6 border-black h-fit flex justify-between pr-3'> 
    //     <p className='font-medium'>What is telehealth, and how does it work with CareKonect?</p>
    //     <FaPlus />
    //   </div>
    //   <div className='border-b w-[50vw] py-6 border-black h-fit flex justify-between pr-3'> 
    //     <p className='font-medium'>Will my medical information be shared with anyone?</p>
    //     <FaPlus />
    //   </div>
    //   <div className='border-b w-[50vw] py-6 border-black h-fit flex justify-between pr-3'> 
    //     <p className='font-medium'>How do I pay for services on CareKonect?</p>
    //     <FaPlus />
    //   </div>
    //   </div>
    // </section>
  )
}

export default Faq
