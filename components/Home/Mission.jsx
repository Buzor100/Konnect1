 import React from 'react'
 
 const Mission = () => {
   return (
     <section className='w-full max-w-7xl mx-auto px-4 py-12 md:py-16 flex flex-col items-center justify-between gap-12 
     font-sans lg:flex-row'>

        <div className='grid grid-cols-2 gap-4  w-full lg:w-1/2 max-w-xl'>
        {/* letf colum */}
        <div className='flex flex-col gap-4'>
            <div className='rounded-xl overflow-hidden shadow-md h-64 md:h-72'>
                <img src="./hands.jpg" alt="Mission1" className='w-full h-full object-cover' />
            
            </div>
            {/* button image */}
            <div className='rounded-xl overflow-hidden shadow-md h-72 md:h-80'>
                <img src="./doctors.jpg" alt="Mission3" className='w-full h-full object-cover' />
            </div>

        </div>
        {/* right colum */}
        <div className=' flex flex-col gap-4 mt-8 md:mask-conic-to-12'>
            {/* top right image */}
            <div className=' overflow-hidden shadow-md h-64 md:h-72'>
                <img src="./Doc.jpg" alt="mission2" className='w-full h-full object-cover' />

            </div>
            {/* button right image */}
             <div className=' overflow-hidden shadow-md h-64 md:h-75'>
                <img src="./four.jpg" alt="mission4" className='w-full h-full object-cover' />

            </div>
        </div>

        </div>
        {/* <div className='w-[50%] lg:w-1/2 flex flex-col justify-center items-start space-y-4'>
            <h1 className='font-bold text-xl md:text-2xl lg:text-5xl  uppercase tracking-wide sm:text-5xl'>Our Mission</h1>
            <p className='text-green-800 text-3xl font-medium md:text-xl leading-tight lg:text-left'>CareKonect:
                 Connecting You to Better Health</p>
            <p className='leading-7 md:text-xl text-sm sm:text-base max-w-xl '>At CareKonect, our mission is to simplify and enhance healthcare access for everyone.
                 We strive to connect
               patients with healthcare providers through a seamless, user-friendly platform, ensuring timely 
              and efficient appointment scheduling,
             prescription management, and secure access to health records. Our commitment is to empower individuals to take control of their 
             health with ease and confidence, fostering a healthier and more connected community.</p>
        </div> */}
        <div className='w-full md:w-[75%] lg:w-1/2 flex flex-col justify-center items-start space-y-4 px-4 md:px-6 lg:px-0'>
    <h1 className='font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl uppercase tracking-wide'>
        Our Mission
    </h1>
    <p className='text-green-800 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium leading-tight'>
        CareKonect: Connecting You to Better Health
    </p>
    <p className='text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed sm:leading-7 md:leading-8 max-w-full lg:max-w-xl'>
        At CareKonect, our mission is to simplify and enhance healthcare access for everyone.
        We strive to connect patients with healthcare providers through a seamless, user-friendly platform, ensuring timely 
        and efficient appointment scheduling, prescription management, and secure access to health records. Our commitment is to empower individuals to take control of their 
        health with ease and confidence, fostering a healthier and more connected community.
    </p>
</div>

       
     </section>
   )
 }
 
 export default Mission
 