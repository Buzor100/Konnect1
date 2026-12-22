import React from "react";
import { useNavigate } from "react-router-dom";

export default function Shortbio() {
  const navigate = useNavigate ();

  const handleLearnMore = () => {
    navigate ('/about')
  }
  return (
    <div className="">
      <div className="flex my-6 overflow-x-auto lg:overscroll-visible lg:justify-center">
        <img
          src="./Gosab.png"
          alt="Gosh"
          className="h-25 md:h-50 lg:h-25 w-auto shrink-0"
        />
        <img
          src="./Drug.png"
          alt="drug"
          className="h-25 md:h-50 lg:h-25 w-auto shrink-0"
        /> 
        <img
          src="./Medicare.png"
          alt="Med"
          className="h-25 md:h-50 lg:h-25 w-auto shrink-0"
        />
        <img
          src="./stork.png"
          alt="Stork"
          className="h-25 md:h-50 lg:h-25 w-auto shrink-0"
        />
        <img
          src="./Otema.png"
          alt="otema"
          className="h-25 md:h-50 lg:h-25 w-auto shrink-0"
        />
        <img
          src="./Medical.png"
          alt=""
          className="h-25 md:h-50 lg:h-25 w-auto shrink-0"
        />
        <img
          src="./Alvis.png"
          alt="alvis"
          className="h-25 md:h-50 lg:h-25 w-auto shrink-0"
        />
        <img
          src="./FMC.png"
          alt="fmc"
          className="h-25 md:h-50 lg:h-25 w-auto shrink-0"
        />
      </div>

      <div className="sm:flex sm:flex-col sm:items-center sm:justify-center md:flex-row mx-5 gap-15 ">
        <div className="flex justify-center md:flex md:gap-6 flex-col items-center lg:items-start gap-3 pb-10">
          <h1 className="font-bold text-3xl">About Us</h1>
          <p className="md:text-xl text-center lg:text-left ">
            CareKonect simplifies health management with personalized advice,
            tailored recommendations, and 24/7 support for booking appointments
            and answering health questions. Enjoy a seamless, proactive, and
            secure healthcare experience with CareKonect.
          </p>
          <button onClick={handleLearnMore} className="bg-green-700 text-white px-7 py-3 rounded-[5px]">
            Learn More
          </button>
        </div>
        <img src="./Nurse.jpg" alt="" width={600} className="md:max-h-100" />
      </div>
    </div>
  );
}
