import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Footer from "../Shared/Footer";
import MainLayout from "../MainLayout/MainLayout";
import Contac from "../Pages/Contac";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/about",
        element: <About />,
      },
      {
        path: '/contact',
        element: <Contac/>
      },
      {
        path:"/home",
        element: <Home/>
      }
      ,{
        path : '/footer',
        element : <Footer/>
      }
    ],
  },
]);

export default router;
