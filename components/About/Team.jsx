import React from 'react'

const Team = () => {
    const meetTeam = [
        {
            id: 1,
            image: <img src="./white.jpg" alt="pic1" />,
            name: "Name: Ukaegbu Chibuzo",
            Position: "Position: CEO",
            bio: "Bio: Chibuzo leads the company with the vision to make healthcare accessible",

        },
        {
            id: 2,
            image: <img src="./girl.jpg" alt="pic2" />,
            name: "Name: Ukaegbu Heritage",
            Position: "Position: CEO",
            bio: "Bio: Heritage heads our tech team, ensuring our platform is cutting edge",

        },
        {
            id: 3,
            image: <img src="./girl.jpg" alt="pic3" />,
            name: "Name: Hart Rejoice",
            Position: "Position: CEO",
            bio: "Bio: Rejoice overseas operations to ensure smooth functioning",

        },
        {
            id: 4,
            image: <img src="./suit.jpg" alt="pic4" />,
            name: "Name: NWANKWO IFEANYI OGBONNAYA",
            Position: "Position: CEO",
            bio: "Bio: IFEANYI overseas the documentation of this site",

        },
    ]
  return (
    <section className='h-70vh bg-white'>
      <div className='text-center'>
        <h1 className='font-medium text-3xl uppercase'>Meet the Team</h1>
        <p>Get to know the dedicated professionals behind carekonect</p>
      </div>
      <div className='flex flex-col md:flex-row w-full h-fit gap-3 px-4'>
      {meetTeam.map((meet) => (
        <div className='bg-white h-[40vh] md:w-[23vw] shadow-md border border-gray-100 rounded-[10px] my-5 flex flex-col pl-5 justify-center gap-3'>
        <div className='w-[20%]'>{meet.image}</div>
        <h2 className='font-bold font-sans text-gray-900'>{meet.name}</h2>
        <p className='font-bold dark:text-black'>{meet.Position} </p>
        <p className='text-gray-800 font-sans'>{meet.bio}</p>


        </div>
      
      ))}
        </div>
    </section>
  )
}

export default Team
