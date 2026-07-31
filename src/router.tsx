import { createBrowserRouter, Outlet } from "react-router-dom";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import HomePage from "./components/pages/HomePage";
import AboutPage from "./components/pages/AboutPage";
import ShopPage from "./components/pages/ShopPage";
import ShopSinglePage from "./components/pages/ShopSinglePage";
import ServicePage from "./components/pages/ServicePage";
import QualityStandartPage from "./components/pages/QualityStandartPage";

function RootLayout() {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}

export const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            { 
                path: "/", 
                element: <HomePage />
             },
            { 
                path: "/about",
                element: <AboutPage />
             },
             { 
                path: "/shop",
                element: <ShopPage />
             },
              { 
                path: "/shopsingle",
                element: <ShopSinglePage />
             },
             { 
                path: "/service",
                element: <ServicePage />
             },
             { 
                path: "/quality",
                element: <QualityStandartPage />
             },
        ]
    }
])