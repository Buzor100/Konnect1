import React from 'react'

export default function Footer() {
  return (
    // <section className="bg-linear-to-b from-[#5c967b] to-[#145a22] h-auto md:h-[40vh] py-8 md:py-0"> 
    // <div className='flex flex-col flex-wrap justify-around text-white pt-7  md:pt-7 px-4 sm:px-6 md:px-0 gap-6 md:gap-0'>
    //   <div className='text-[11px] font-sans space-y-2'>
    //   <img src="./logo.png" alt="Logo" className='w-50' />
    //   <p>About us</p>
    //   <p>Our team</p>
    //   <p>Careers</p>
    //   <p>Press</p>
    //   </div>
    //   <div className='text-[12px] font-sans space-y-2'>
    //     <h5 className='font-medium text-[13px]'>Search by</h5>
    //     <p>Specialty</p>
    //     <p>City</p>
    //     <p>Insurance</p>
    //     <p>Hospital</p>
    //     <p>Center</p>
    //   </div>
    //   <div className='text-[12px] font-sans space-y-2'>
    //     <h5 className='font-medium text-[13px]'>Are you A Doctor?</h5>
    //     <p>Join CareKonect</p>
    //   </div>
    //   <div className='text-[12px] font-sans space-y-2'>
    //     <h5 className='font-medium text-[13px]'>Need Help?</h5>
    //     <p>Medical library</p>
    //     <p>Contact us</p>
    //     <p>Terms of use</p>
    //     <p>Privacy Policy</p>
    //     <p>Doctor's privacy policy</p>
    //   </div>
    // </div>
    //   <div className='outline-1 outline-white mx-25 mt-7 '/>
    //   <div className='flex justify-between text-white px-20 pt-4 text-[11px]'>
    //   <div className='flex gap-5'>
    //     <img src="./adobe.png" alt="Adobe logo" />
    //     <p>Adobe</p>
    //   </div>
    //   <div>
    //   <p className='text-gray-300'>  &copy; 2024 Adobe Inc. All rights reserved.</p>
    //   </div>
    //   <p>English</p>
    //   <p>Privacy</p>
    //   <p>Community</p>
    //   <p>Do not sell or share my personal information</p>
    //   </div>
    // </section>

    <section className="bg-linear-to-b from-[#5c967b] to-[#145a22] h-auto md:h-[40vh] py-8 md:py-0">
  <div className='flex flex-col sm:flex-row flex-wrap md:flex-nowrap justify-around text-white pt-4 md:pt-7 px-4 sm:px-6 md:px-0 gap-6 md:gap-0'>
    <div className='text-[11px] font-sans space-y-2 text-center sm:text-left'>
      <img src="./logo.png" alt="Logo" className='w-32 sm:w-40 md:w-50 mx-auto sm:mx-0' />
      <p>About us</p>
      <p>Our team</p>
      <p>Careers</p>
      <p>Press</p>
    </div>
    <div className='text-[11px] sm:text-[12px] font-sans space-y-2 text-center sm:text-left'>
      <h5 className='font-medium text-[12px] sm:text-[13px]'>Search by</h5>
      <p>Specialty</p>
      <p>City</p>
      <p>Insurance</p>
      <p>Hospital</p>
      <p>Center</p>
    </div>
    <div className='text-[11px] sm:text-[12px] font-sans space-y-2 text-center sm:text-left'>
      <h5 className='font-medium text-[12px] sm:text-[13px]'>Are you A Doctor?</h5>
      <p>Join CareKonect</p>
    </div>
    <div className='text-[11px] sm:text-[12px] font-sans space-y-2 text-center sm:text-left'>
      <h5 className='font-medium text-[12px] sm:text-[13px]'>Need Help?</h5>
      <p>Medical library</p>
      <p>Contact us</p>
      <p>Terms of use</p>
      <p>Privacy Policy</p>
      <p>Doctor's privacy policy</p>
    </div>
  </div>
  
  <div className='outline-1 outline-white mx-4 sm:mx-10 md:mx-25 mt-7' />
  
  <div className='flex flex-col md:flex-row flex-wrap justify-center md:justify-between items-center text-white px-4 sm:px-10 md:px-20 pt-4 text-[10px] sm:text-[11px] gap-3 md:gap-0'>
    <div className='flex gap-3 sm:gap-5 items-center'>
      <img src="./adobe.png" alt="Adobe logo" className='w-6 sm:w-auto' />
      <p>Adobe</p>
    </div>
    <div>
      <p className='text-gray-300 text-center'>&copy; 2024 Adobe Inc. All rights reserved.</p>
    </div>
    <div className='flex flex-wrap justify-center gap-3 sm:gap-5 md:gap-0'>
      <p>English</p>
      <p>Privacy</p>
      <p>Community</p>
      <p className='text-center sm:text-left'>Do not sell or share my personal information</p>
    </div>
  </div>
</section>
  )
}
