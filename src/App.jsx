import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Layout from "../components/layout";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Notfound from "./Pages/Notfound";
import Product from "./Pages/Product";


function App() {
  const navList = [
    {
      path: "/about",
      element: <About />,
    },
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/contact",
      element: <Contact />,
    },
    {
      path: "/product",
      element: <Product />
    }
  ];
  const authRoutes = [
    { 
      path: "/login", 
      element: <Login /> 
    },
    { path: "/signup", 
      element: <Signup /> 
    },
    { path: "*", 
      element: <Notfound /> },
  ];


  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {navList.map((r, idx) => (
          <Route key={idx} path={r.path} element={r.element} />
        ))}
      </Route>

      {authRoutes.map((r, idx) => (
        <Route key={idx} path={r.path} element={r.element} />
      ))}
    </Routes>
  );
}

export default App;
