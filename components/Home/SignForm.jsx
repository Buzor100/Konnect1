 import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from '../ui/toast';
import { useNavigate } from "react-router-dom";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { GoEyeClosed } from "react-icons/go";
import { useState } from "react";


// Schema with validation and password confirmation
const schema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters")
      .max(8, "Username must not exceed 8 characters"),
    email: z.email("Invalid email address"),
    password: z.string().min(3, "Password must be at least 3 characters"),
    confirmpassword: z.string().min(3, "Password must be at least 3 characters"),
  })

  .refine((data) => data.password === data.confirmpassword, {
    message: "Passwords do not match",
    path: ["confirmpassword"], // error attaches to confirmpassword field
  });

export default function SignForm() {
  const {
      register,
      reset,
      handleSubmit,
      formState: { errors },
    } = useForm({ resolver: zodResolver(schema) });
  
      const SubmitFn = (data) => {
    // 1. Get existing users from localStorage (or empty array)
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    // 2. Check if email already registered
    const userExists = existingUsers.some((user) => user.email === data.email);
    if (userExists) {
      alert("Email already registered. Please login.");
      return;
    }

    // 3. Add new user (store only email + password)
    const newUser = { email: data.email, password: data.password };
    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Signup successful! You can now login.");
     // Redirect to login page
      window.location.href = "Login"; 
    reset(); 
  };

  const navigate = useNavigate ();
  
    const Login = () => {
      navigate ('/login')
    }
    
      const [password, SetPassword] = useState(false);
      const [confirmpassword, setConfirmPassword] = useState(false);

    

  return (
    <section className="flex flex-col lg:flex-row justify-center items-center  gap-10 lg:p-10 py-5">
      <img className="w-[40vw]  " src="./care.jpg" alt="" />
      <div>
        <h1 className="text-center text-3xl my-3 font-medium">SIGNUP</h1>
        <form
          onSubmit={handleSubmit(SubmitFn)}
          action=""
          className=" flex-1 w-full  rounded-sm space-y-2 "
        >
          <div>
          <label htmlFor="name">Username</label>
          <input
            className="border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw] dark:text-black"
            type="text"
            placeholder="Enter your username"
            {...register("username")} 
          />
          {errors.username && <p className='errorMsg'>
                {errors.username.message}</p>}
          </div>
            <div>
          <label htmlFor="email">Email</label>
          <input
            className="border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw] dark:text-black"
            type="email"
            placeholder="Enter your email address"
            {...register("email")}
          />
           {errors.email && <p className='errorMsg'>
                {errors.email.message}</p>}
          </div>

            <div className="relative">
          <label htmlFor="password">Password</label>
          <input
            className="border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw] dark:text-black"
            type={password ? "text" : "password" }
            placeholder="create a password"  
            {...register("password")}
          />
          <div onClick={()=>{SetPassword(!password)}} className="flex justify-end absolute right-4 bottom-4 cursor-pointer">
            {password ? (
          <MdOutlineRemoveRedEye className="text-black" size={20} />
            ) : (
          <GoEyeClosed  className="text-black" size={18} />
            )}
          </div>
            {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
            </div>
            
            <div className="relative">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            className="border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw] dark:text-black"
            type={confirmpassword ? "text" : "password" }
            placeholder="Re-enter password"
            {...register("confirmpassword")}
          />
           <div onClick={()=>{setConfirmPassword(!confirmpassword)}} className="flex justify-end absolute right-4 bottom-4 cursor-pointer">
            {confirmpassword ? (
          <MdOutlineRemoveRedEye className="text-black" size={20} />
            ) : (
          <GoEyeClosed  className="text-black" size={18} />
            )}
          </div>
          {errors.confirmpassword && (
            <p className="text-red-500 text-sm">{errors.confirmpassword.message}</p>
          )}
          </div>
          <div className="flex gap-3 my-4">
            <input type="checkbox" name="" id="" className="w-5" />
            <label htmlFor="" className="text-sm font-normal">
              I agree to the terms and conditions
            </label>
          </div>
          <div className="flex flex-col  justify-center items-center">
            <button
              type="submit"
              className="bg-[#16a362] text-white py-5 px-4 w-[25vw] text-[13px] font-medium rounded-md text-center"
            >
              Sign Up
            </button>
            <div className="flex gap-6 relative mb-3">
              <p className=" border-t border-gray-200 w-30 mt-3" />
              <p className=" border-t border-gray-200 w-30 mt-3" />
              <p className="absolute left-31.5 top-1 text-[10px] text-gray-500">
                or
              </p>
            </div>
            <button className="border border-gray-500 py-5 px-4 w-[25vw] rounded-md text-center flex justify-center items-center gap-2 text-[10px] font-medium">
              <img className="w-5 " src="./Goggle.png" alt="" /> Sign up with
              Goggle
            </button>
            <p className="text-sm font-medium">
              Already have an account?{" "}
              <a onClick={Login}  href="#" className="text-[#16a362] font-medium">
                Login
              </a>
              
            </p>
          </div>
        </form>
      </div>
    </section>
  )

}



// Signup.jsx
// import React from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";

// const schema = z
//   .object({
//     username: z.string().min(3).max(8),
//     email: z.string().email("Invalid email"),
//     password: z.string().min(6, "Password must be at least 6 characters"),
//     confirmpassword: z.string().min(6),
//   })
//   .refine((data) => data.password === data.confirmpassword, {
//     message: "Passwords do not match",
//     path: ["confirmpassword"],
//   });

// export default function Signup() {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({ resolver: zodResolver(schema) });

//   const onSubmit = (data) => {
//     // 1. Get existing users from localStorage (or empty array)
//     const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

//     // 2. Check if email already registered
//     const userExists = existingUsers.some((user) => user.email === data.email);
//     if (userExists) {
//       alert("Email already registered. Please login.");
//       return;
//     }

//     // 3. Add new user (store only email + password)
//     const newUser = { email: data.email, password: data.password };
//     const updatedUsers = [...existingUsers, newUser];
//     localStorage.setItem("users", JSON.stringify(updatedUsers));

//     alert("Signup successful! You can now login.");
//     reset(); // clear form
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)}>
//       <input {...register("email")} placeholder="Email" />
//       {errors.email && <p>{errors.email.message}</p>}

//       <input {...register("password")} type="password" placeholder="Password" />
//       {errors.password && <p>{errors.password.message}</p>}

//       <input {...register("confirmpassword")} type="password" placeholder="Confirm" />
//       {errors.confirmpassword && <p>{errors.confirmpassword.message}</p>}

//       <button type="submit">Sign Up</button>
//     </form>
//   );
// }