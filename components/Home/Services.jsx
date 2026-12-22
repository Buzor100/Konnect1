import React from "react";
import { FaFilePrescription, FaLaptopMedical } from "react-icons/fa";

const Services = () => {
  const servicesData = [
    {
      title: "TELEMEDICINE",
      description:
        "CareKonect: Consult doctors, get prescriptions, and access advice from home.",
      icon: <FaLaptopMedical className="w-6 h-6 text-[#237A3B]" />,
    },
    {
      title: "APPOINTMENT SCHEDULE",
      description:
        "CareKonect simplifies healthcare appointments, offering quick booking, real-time slots and instant confirmations.",
      icon: <FaLaptopMedical className="w-6 h-6 text-[#237A3B]" />,
    },
    {
      title: "PRESCRIPTION MANAGEMENT",
      description:
        "CareKonect: Digital prescription management for easy tracking and refils.",
      icon: <FaFilePrescription className="w-6 h-6 text-[#237A3B]" />,
    },
    {
      title: "HEALTH RECORDS",
      description:
        "CareKonect: Securely manage, access, and share your health records.",
      icon: <FaFilePrescription className="w-6 h-6 text-[#237A3B]" />,
    },
  ];

  return  (
    <section className="w-full bg-[#ffffff] py-12 font-sans">
        <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-center text-black uppercase tracking-wide mb-14">WE PROVIDE</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 items-start">
                {servicesData.map((service, index) => (
                    <div key={index} className="relative bg-white rounded-lg pt-10 pb-6 px-5 text-center shadow-md border border-gray-100 flex
                    flex-col items-center justify-center">
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#C3ECCB] flex  items-center justify-center shadow-sm">
                            {service.icon}
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm md:text-base uppercase tracking-tight mb-2">{service.title}</h3>
                        <p className="text-gray-600 text-xs md:text-sm leading-relaxed max-w-xs mx-auto">{service.description}</p>

                    </div>
                ))}
            </div>
        </div>
    </section>
  )
  
};

export default Services;
