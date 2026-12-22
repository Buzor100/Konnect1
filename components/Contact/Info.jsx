import React from 'react'
import { FaPhone } from 'react-icons/fa6'
import { MdOutlineEmail } from 'react-icons/md'

const Info = () => {
    const Contacts = [
        {
            id: 1,
            icon: <MdOutlineEmail /> ,
            email: "Email:",
            inquiry: "General inquiries: info@CareKonect.com",
            customer: "Customer Support: support@CareKonect.com",
            Partnership: "Patnerships: patnerships@CareKonect.com",
        },
        {
            id: 2,
            icon: <FaPhone />,
            email: "Phone",
            inquiry: "Main Line: 1-800-123-4567",
            customer:  "Customer Support: 1-800-765-4321"
        }
    ]
  return (
    <section className='bg-linear-to-b from-[#92d7b7] to-[#145a22]  h-[90vh]'>
      
      <div className='flex flex-col md:flex-row gap-5 md:space-x-30 items-center justify-center  h-full'>
            {Contacts.map((contact,index) => (
             <div className='bg-white h-auto w-[80vw] md:h-[40vh] md:w-[35vw] lg:w-[25vw] lg:h-[35vh] rounded-md px-5  py-3' key={index}> 

                <div className='text-5xl text-green-700'>{contact.icon}</div>
                <p className='font-bold dark:text-black'>{contact.email}</p>
                <p className='mt-4 text-[13px] font-sans leading-5 dark:text-black '>{contact.inquiry}</p>
                <p className='text-[13px] font-sans leading-5 dark:text-black'>{contact.customer}</p>
                <p className='text-[13px] font-sans leading-5 dark:text-black'>{contact.Partnership}</p>

             </div>
                
                
            ))}
        
            </div>
    </section>
  )
}

export default Info
  