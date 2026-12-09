import { createBrowserRouter } from "react-router-dom";
import Layout from "../layouts/Layout";
import Home from "../pages/Home";
import AboutPage from "../pages/AboutPage";
import ServicesPage from "../pages/ServicesPage";
import EmployersPage from "../pages/EmployersPage";
import ContactPage from "../pages/ContactPage";
import NotFound from "../pages/NotFound";
import { getRouterBasename } from "../utils/routerBasename";

const basename = getRouterBasename();

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Home /> },
        { path: "about", element: <AboutPage /> },
        { path: "services", element: <ServicesPage /> },
        { path: "employers", element: <EmployersPage /> },
        { path: "contact", element: <ContactPage /> },
      ],
    },
  ],
  basename ? { basename } : undefined
);