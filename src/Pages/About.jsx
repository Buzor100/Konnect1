
import Shortbio2 from '@/components/About/Shortbio2'
import Team from '@/components/About/Team'
import Mission from '@/components/Home/Mission'
import Offer from '@/components/Home/Offer'
import Hero from '@/components/ui/hero'
import React from 'react'

export default function About() {
  return (
    <>
      <Hero img={"/hero.jpg"} opacity={"bg-black/40"}>
      <h1 className='font-extrabold text-5xl'>ABOUT US</h1>
      </Hero>
      < Shortbio2 />
      <Offer />
      <Team />
      <Mission />
    </>
  )
}
