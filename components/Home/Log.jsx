import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { GoEyeClosed } from "react-icons/go";
import { useAuth } from "@/src/context/AuthContext";

// Zod validation schema
const schema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(3, "Password must be at least 3 characters"),
});

const Log = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    // 1. Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // 2. Find a matching user
    const matchedUser = users.find(
      (user) => user.email === data.email && user.password === data.password,
    );

    if (matchedUser) {
      alert("Login successful!");
      // Redirect to home page
      window.location.href = "/";
    } else {
      alert("Invalid email or password!");
    }
  };
  const navigate = useNavigate();

  const Register = () => {
    navigate("/signup");
  };

  const [password, setPassword] = useState(false);
  return (
    <section className=" flex flex-col lg:flex-row justify-start items-center gap-10 lg:p-10 py-5">
      <img className="lg:w-[40vw] px-5" src="./login.png" alt="" />

      <div>
        <h1 className="text-center text-3xl my-3 font-medium">LOGIN</h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex-1 w-full rounded-sm space-y-2"
        >
          <label htmlFor="email">Email or Username</label>
          <input
            className="border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw] dark:text-black"
            type="email"
            id="email"
            placeholder="Enter your email or username"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}

          <div className="relative">
            <label htmlFor="password">Password</label>
            <input
              className="border-2 bg-white py-3 px-4 rounded-md w-[80vw] lg:w-[40vw] dark:text-black"
              type={password ? "text" : "password"}
              id="password"
              placeholder="Enter your password"
              {...register("password")}
            />
            <div
              onClick={() => {
                setPassword(!password);
              }}
              className="flex justify-end absolute right-4 bottom-4 cursor-pointer"
            >
              {password ? (
                <MdOutlineRemoveRedEye className="text-black" size={20} />
              ) : (
                <GoEyeClosed className="text-black" size={18} />
              )}
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          <div className="flex gap-3 my-4">
            <input type="checkbox" className="w-5" />
            <label className="text-sm font-normal">Remember me</label>
          </div>

          {/* Submit button INSIDE the form */}
          <div className="flex flex-col justify-center items-center mt-7">
            <button
              type="submit"
              className="bg-[#16a362] text-white py-3 px-4 w-[60vw] lg:w-[25vw] text-[13px] font-medium rounded-md text-center"
            >
              Login
            </button>
          </div>
        </form>

        {/* Social login / extra buttons – these are not part of the form */}
        <div className="flex flex-col justify-center items-center">
          <div className="flex gap-6 relative mb-3">
            <p className="border-t border-gray-200 md:w-30 w-20 mt-3" />
            <p className="border-t border-gray-200 md:w-30 w-20 mt-3" />
            <p className="absolute left-22 top-1 text-[10px] text-gray-500">
              or
            </p>
          </div>
          <button className="border border-gray-500 py-3 px-4 w-[60vw] lg:w-[25vw] rounded-md text-center flex justify-center items-center gap-2 text-[10px] font-medium">
            <img className="w-5" src="./Goggle.png" alt="" /> Login with Google
          </button>
          <p className="text-sm font-medium">
            Don't have an account?{" "}
            <a
              onClick={Register}
              href="#"
              className="text-[#16a362] font-medium"
            >
              Register
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Log;
