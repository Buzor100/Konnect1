import Shortbio from "@/components/Home/Shortbio";
import React from "react";
import Hero from "@/components/ui/hero";
import Offer from "@/components/Home/Offer";
import Mission from "@/components/Home/Mission";
import User from "@/components/Home/User";
import Services from "@/components/Home/Services";
import { useNavigate } from "react-router-dom";


export default function Home() {
   const navigate = useNavigate();
  
    const Book = () => {
      navigate ("/signup")
    }
  return (
    <div>
      <Hero img={"/hero.jpg"} opacity={"bg-black/80"}>
        <h1 className="text-[#16A362] text-3xl sm:text-4xl font-bold md:text-6xl leading-tight tracking-wide max-w-4xl text-center">
          Book healthcare Appointments{" "}
          <span className="text-white"> with Ease</span>
        </h1>
        <p className="md:text-2xl sm:text-xl max-w-3xl leading-relaxed text-center">
          Connecting you with the right healthcare professionals quickly and
          conveniently
        </p>
        <button onClick={Book} className="bg-[#16A362] px-8 py-2 text-lg font-medium rounded-sm cursor-pointer">
          Book Appointment
        </button>
      </Hero>
      <Shortbio />
      <Offer  />
      <Mission />
      <User />
      <Services />
    </div>
  );
}
