import React from "react";
import {
  FaCalendarCheck,
  FaHandHoldingMedical,
  FaUserCheck,
} from "react-icons/fa";

const Cards = [
  {
    id: 1,
    icon: <FaHandHoldingMedical />,
    title: "ALL YOUR HEALTHCARE NEEDS",
    description:
      "Search for and book a doctor's appointment,either in-clinic, or a teleconsultation",
  },
  {
    id: 2,
    icon: <FaUserCheck />,
    title: "VERIFIED PATIENTS REVIEWS",
    description:
      "Doctor ratings are from patients who booked and visited the doctor through CareKonect",
  },
  {
    id: 3,
    icon: <FaCalendarCheck />,
    title: "YOUR BOOKING IS CONFIRMED",
    description:
      "Your booking is automatically confirmed, as the doctor specifies his working hours and is notified of the booking details",
  },
];

export default function Offer() {
  return (
    <div className="bg-linear-to-b from-[#5DD9A0] via-[#42A96E] to-[#145a22] min-h-100 my-10 dark:bg-[black] ">
      <h1 className="text-center font-bold text-2xl py-9">What we offer</h1>
      <section className=" flex flex-col items-center justify-center gap-10 md:flex-row w-full">
        {Cards.map((Card, index) => (
          <div
            key={index}
            className="bg-white w-fit h-fit md:min-h-[40vh] sm:w-full flex flex-col justify-center items-start rounded-[10px] gap-3 px-10 pt-6 pb-5 mb-5 mx-2"
          >
            <div className="bg-green-100 rounded-full p-3 flex items-center justify-center text-green-800">
              {Card.icon}
            </div>
            <h1 className="font-medium dark:text-black">{Card.title}</h1>
            <p className="text-[15px] text-gray-600 text-left">
              {Card.description}{" "}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
