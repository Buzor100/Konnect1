import React, { useContext } from "react";
// import Contact from "../../Pages/Contact";
import { Links, NavLink } from "react-router-dom";
import MobileNav from "./MobileNav";
import { links, authlinks } from "./Navlist";
import { useTheme } from "@/src/context/ThemeProvider";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLogout = () => {
    setIsLoggedIn(!isLoggedIn);
  };
  return (
    <header className="flex justify-between items-center px-4 bg-white h-[15vh] text-gray-500 sticky top-0 w-full z-1000 shadow-md border border-gray-100 dark:bg-[#206e30]">
      <img src="/logo.png" alt="Logo" width={200} height={80} />
      <nav className="lg:flex hidden gap-20 text-lg text-gray-500">
        {links.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={({ isActive }) =>
              `${isActive ? "text-[#206E30] dark:text-gray-800 font-medium" : "text-gray-600 dark:text-white"}`
            }
          >
            {n.title}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={toggleTheme}
        className="px-3 py-1.5 rounded dark:bg-white/70 bg-[#206E30]"
      >
        {theme === "dark" ? (
          <Sun className="text-[#206E30] w-5 h-5" />
        ) : (
          <Moon className=" text-white w-5 h-5" />
        )}
      </button>
      <nav className="lg:flex hidden gap-10 text-lg text-gray-500">
        {isLoggedIn ? (
          <button
            className=" px-2 py-1 text-white rounded-md bg-red-700"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          authlinks.map((n) => (
            <NavLink
              key={n.title}
              to={n.path}
              className={`border-[#206E30] border px-3 py-1 rounded-md ${
                n.path === "/signup"
                  ? "text-white bg-[#206E30]"
                  : "bg-white text-[206E30]"
              }`}
            >
              {n.title}
            </NavLink>
          ))
        )}
      </nav>

      <div className="lg:hidden">
        <MobileNav />
      </div>
    </header>
  );
}

// import React from "react";
// import { NavLink } from "react-router-dom";
// import MobileNav from "./MobileNav";
// import { links, authlinks } from "./Navlist";
// import { useTheme } from "@/src/context/ThemeProvider";
// import { Moon, Sun } from "lucide-react";
// import { useState } from "react";

// export default function Header() {
//   const { theme, toggleTheme } = useTheme();
//   const { isLoggedIn, logout } =

//   // const handleLogout = () => {
//   //   setIsLoggedIn(false);
//   // };

//   return (
//     <header className="flex justify-between items-center px-4 bg-white h-[15vh] text-gray-500 sticky top-0 w-full z-1000 shadow-md border border-gray-100 dark:bg-[#206e30]">
//       <img src="/logo.png" alt="Logo" width={200} height={80} />

//       {/* Main nav links */}
//       <nav className="lg:flex hidden gap-20 text-lg text-gray-500">
//         {links.map((n) => (
//           <NavLink
//             key={n.title}
//             to={n.path}
//             className={({ isActive }) =>
//               `${
//                 isActive
//                   ? "text-[#206E30] dark:text-gray-800 font-medium"
//                   : "text-gray-600 dark:text-white"
//               }`
//             }
//           >
//             {n.title}
//           </NavLink>
//         ))}
//       </nav>

//       {/* Theme toggle */}
//       <button
//         onClick={toggleTheme}
//         className="px-3 py-1.5 rounded dark:bg-white/70 bg-[#206E30]"
//       >
//         {theme === "dark" ? (
//           <Sun className="text-[#206E30] w-5 h-5" />
//         ) : (
//           <Moon className="text-white w-5 h-5" />
//         )}
//       </button>

//       {/* Auth area */}
//       <nav className="lg:flex hidden gap-10 text-lg text-gray-500">
//         {isLoggedIn ? (
//           <button
//             className="px-2 py-1 text-white rounded-md bg-red-700"
//             onClick={logout}
//           >
//             Logout
//           </button>
//         ) : (
//           authlinks.map((n) => (
//             <NavLink
//               key={n.title}
//               to={n.path}
//               className={`border-[#206E30] border px-3 py-1 rounded-md ${
//                 n.path === "/signup"
//                   ? "text-white bg-[#206E30]"
//                   : "bg-white text-[#206E30]"
//               }`}
//             >
//               {n.title}
//             </NavLink>
//           ))
//         )}
//       </nav>

//       <div className="lg:hidden">
//         <MobileNav />
//       </div>
//     </header>
//   );
// }
