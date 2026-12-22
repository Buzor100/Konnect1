import React from 'react'

export default function Hero({img, children, opacity}) {
  return (
    <section className='min-h-screen relative'>
      <img src={img} alt="hero image" className='h-full w-full object-cover absolute inset-0'/>
      <div className={`absolute inset-0 ${opacity}`} />
      <div className='relative z-50 flex flex-col gap-4 justify-center items-center min-h-screen text-white'>
        {children}
      </div>
    </section>
  )
}
