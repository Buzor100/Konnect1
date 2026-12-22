import React from "react";

const Shortbio2 = () => {
  return (
    <div className="sm:flex sm:flex-col sm:items-center sm:justify-center md:flex-row mx-5 gap-15 py-8 ">
      <div className="flex justify-center md:flex md:gap-6 flex-col items-center lg:items-start gap-3 pb-10">
        <h1 className="font-bold text-3xl">About Us</h1>
        <p className="md:text-xl text-center lg:text-left ">
          CareKonect simplifies health management with personalized advice,
          tailored recommendations, and 24/7 support for booking appointments
          and answering health questions. Enjoy a seamless, proactive, and
          secure healthcare experience with CareKonect.
        </p>
      </div>
      <img src="./Nurse.jpg" alt="" width={600} className="md:max-h-100" />
    </div>
  );
};

export default Shortbio2;
