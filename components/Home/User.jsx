import React from "react";

const User = () => {
  const UserCard = [
    {
      id: 1,
      description:
        "CareKonect made booking my doctor's appointment so easy and stress free. I found the perfect specialist in minutes",
      image: <img src="./man.jpg" alt="john" />,
      name: "John Doe",
      title: "HR Manager",
    },
    {
      id: 2,
      description:
        "Using CareKonect has streamlined my appointment scheduling process, allowing me to focus more on patient care",
      image: <img src="./suit.jpg" alt="Dr john" />,
      name: "Dr.John M.",
      title: "General Practitioner",
    },
    {
      id: 3,
      description:
        "Thanks to CareKonect, I no longer have to wait on hold to schedule my visits. It's a game changer for managing my healthcare",
      image: <img src="./white.jpg" alt="Dr john" />,
      name: "Michael B",
      title: "HR Manager",
    },
  ];
  return (
    // <section className=" h-fit mx-0 lg:mx-20 pb-18 md:pb-15  bg-gray-200">
    //   <h1 className="text-center text-3xl font-bold uppercase py-10">
    //     What Our Users say
    //   </h1>
    //   <div className="flex flex-col md:flex-row gap-3 lg:gap-6 justify-center items-center mx-5 md:mx-2 space-y-15 md:space-y-0 ">
    //     {UserCard.map((cd) => (
    //       <div className=" relative bg-white h-fit w-full rounded-[10px] px-8 py-8 md:py-10 text-[14px] flex flex-col gap-5 sm:text-[14px] ">
    //         <div className="absolute left-6 top-45 md:top-50 lg:top-50 rotate-270 w-0 h-0 border-t-30 border-t-transparent border-r-70 border-r-white border-b-30 border-b-transparent"></div>
    //         {cd.description}
    //         <div className="flex gap-3">
    //           <div className="w-9 h-9 flex rounded-[50%]">{cd.image}</div>
    //           <div className="flex-col gap-4">
    //             <p className="text-green-600">{cd.name}</p>
    //             <p>{cd.title} </p>
    //           </div>
    //         </div>
    //       </div>
    //     ))}
    //   </div>
    // </section>

    <section className="h-fit mx-0 lg:mx-20 pb-12 md:pb-15 bg-gray-200 dark:bg-gray-800">
  <h1 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold uppercase py-8 md:py-10 px-4">
    What Our Users Say
  </h1>
  
  <div className="flex flex-col md:flex-row gap-6 lg:gap-8 justify-center items-stretch px-4 md:px-6 lg:px-8">
    {UserCard.map((cd, index) => (
      <div 
        key={index}
        className="relative bg-white w-full max-w-sm md:max-w-none rounded-[10px] px-6 sm:px-8 py-8 md:py-10 text-sm sm:text-[14px] md:text-base flex flex-col gap-5 shadow-md hover:shadow-lg transition-shadow duration-300"
      >
        {/* Triangle pointer - repositioned for better responsiveness */}
        <div className="absolute -bottom-5 left-8 transform -translate-x-1/2 md:left-8 md:transform-none w-0 h-0 
          border-l-15 border-l-transparent 
          border-t-20 border-t-white 
          border-r-15 border-r-transparent
          md:border-l-20 md:border-l-transparent
          md:border-t-25 md:border-t-white
          md:border-r-20 md:border-r-transparent">
        </div>
        
        {/* Description */}
        <p className="flex-1 text-gray-700 leading-relaxed">{cd.description}</p>
        
        {/* User Info */}
        <div className="flex items-center gap-3 mt-2">
          <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-full overflow-hidden bg-gray-300">
            {cd.image}
          </div>
          <div className="flex flex-col">
            <p className="text-green-600 font-semibold text-sm md:text-base">{cd.name}</p>
            <p className="text-gray-500 text-xs md:text-sm">{cd.title}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
  );
};

export default User;
