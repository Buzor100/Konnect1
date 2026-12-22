import React from 'react'

const InTouch = () => {
  return (
    <section className='flex justify-center items-center px-6 w-screen gap-5 py-4 '>
        
      <div className='lg:w-[30%] '>
        <h2 className='font-bold text-2xl text-center'>Get In Touch</h2>
        <p className='font-medium text-center'>Feel free to contact us and we'll get back to you as soon as we can. We're here to help you with any questions or support you need.</p>
      </div>
      <div className='flex flex-col lg:ml-20 lg:py-8 '>
        <label htmlFor="Name" className='font-bold'>Name</label>
        <input type="text" placeholder='Enter your name' className='bg-gray-300 mb-4' />
        <label htmlFor="email" className='font-bold'>Email Address</label>
        <input type="text" placeholder='Enter your email' className='bg-gray-300 mb-4' />
        <label htmlFor="" className='font-bold'>Leave a Message</label>
        <textarea name="" id="" placeholder='Message' rows={5} className='bg-gray-300'></textarea>
        <button className='bg-green-600 py-4 text-white mt-2 rounded-[5px]'>Send Message</button>
      </div>
    </section>
  )
}

export default InTouch
