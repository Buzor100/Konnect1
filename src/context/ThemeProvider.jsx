
import { React, useState, useEffect, useContext, createContext} from "react";

const ThemeContext = createContext();
export default function ThemeProvider({children}) {
const currentTheme = localStorage.getItem("theme");

    const [theme, setTheme] = useState(currentTheme || "light"); 
    const toggleTheme = () => {
      setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };
    
    useEffect(() => {

    
    if(theme==="dark") {
   document.documentElement.classList.add("dark");
    } else {
       document.documentElement.classList.remove("dark");
    }
      localStorage.setItem("theme", theme);
     
  }, [theme]);
    return  (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  );
};
// No 3. accessing a values passed through useContext
export function useTheme() {
  return useContext(ThemeContext);
}