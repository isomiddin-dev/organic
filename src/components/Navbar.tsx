import {   ChevronDown, Menu, Search, ShoppingCart, } from "lucide-react";
import { useState } from "react";
import organickLogo from "../assets/img/HomePage/navbar/organick-logo.svg"
import { Link } from "react-router-dom";


export default function Navbar() {
    const [openDropdown, setOpenDropdown] = useState(false);
    const [openSidebar, setOpenSidebar] = useState(false)

    return(
        
        <div className="container mx-auto max-[1280px]:mx-0  ">
            <nav className="h-full px-5 py-5 relative flex justify-between items-center gap-7 max-[1280px]:gap-20  ">

                 
                {/* burger */}
                <Menu   
                className="max-[400px]:w-5 z-20   hidden! max-[800px]:block! text-green-200"
                onClick={() => setOpenSidebar(!openSidebar)}
                /> 


                <h1 
                    className="text-4xl font-roboto text-[#274C5B] flex items-center gap-3 font-bold max-[1280px]:text-3xl max-[800px]:absolute max-[400px]:text-2xl   left-20 max-[400px]:left-15  "> 
                        <img src={organickLogo} alt="" />
                        Organick
                    </h1>

   

                  
                <ul className="flex items-center   gap-8 text-[#274C5B] cursor-pointer max-[1280px]:gap-5 max-[800px]:hidden">    
                   
                    <li className="text-xl font-roboto font-bold hover:scale-110 hover:text-black transition-all duration-200 ease-in-out relative cursor-pointer whitespace-nowrap max-[1210px]:text-sm">
                        <Link to="/">
                        Home
                        </Link>
                        </li>

                    <li className="text-xl font-roboto font-bold hover:scale-110 hover:text-black transition-all duration-200 ease-in-out relative cursor-pointer whitespace-nowrap max-[1210px]:text-sm">
                    <Link to="/about">
                        About
                    </Link>
                        </li>                
                     {/* dropdown */}
                    <li className="text-xl font-roboto font-bold   relative cursor-pointer whitespace-nowrap max-[1210px]:text-sm">
                        <button 
                            className="flex items-center "
                            onClick={() => setOpenDropdown(!openDropdown)}
                        >
                            Pages
                            <ChevronDown
                            size={12}
                            className={`text-neutral-500 transition-transform duration-300 ${openDropdown ? "rotate-180" : ""}`} />
                        </button>

                        {openDropdown && (
                            
                            <ul className="absolute bg-black p-3 border border-neutral-400 rounded-lg -left-1 text-white">
                                <li>
                                <Link to="/shopsingle">
                                    Shop Single
                                </Link>
                                </li>

                                <li>
                                <Link to="/service">    
                                    Services
                                </Link>
                                </li>

                                <li>
                                <Link to="/quality">
                                    Quality Standart
                                </Link>
                                </li>
                            </ul>
                        )}


                    </li>
                    
                    <li className="text-xl font-roboto font-bold hover:scale-110 hover:text-black transition-all duration-200 ease-in-out relative cursor-pointer whitespace-nowrap max-[1210px]:text-sm">
                    <Link to="/shop">    
                        Shop
                    </Link>
                        </li>

                    <li className="text-xl font-roboto font-bold  hover:scale-110 hover:text-black transition-all duration-200 ease-in-out relative cursor-pointer whitespace-nowrap max-[1210px]:text-sm">Projects</li>

                    <li className="text-xl font-roboto font-bold  hover:scale-110 hover:text-black  transition-all duration-200 ease-in-out relative cursor-pointer whitespace-nowrap max-[1210px]:text-sm">News</li>
                </ul>

                
                        
                        {/* icon */}
                <div className=" text-white flex gap-5 max-[1280px]:mr-0 max-[800px]:absolute  max-[1025px]:right-3   max-[400px]:gap-3">
                  <Search  className=" bg-[#7EB693] text-xl w-12 h-12 px-3 py-3 hover:scale-110 hover:bg-white hover:text-black border hover:border-black   rounded-full" />
                  <ShoppingCart className="bg-[#274C5B] text-xl w-12 h-12 px-3 py-3  hover:scale-110 hover:bg-white hover:text-black border hover:border-black  rounded-full" />
 
                </div>

                        {/* sidebar */}

                <div className={`fixed h-full w-1/2 bg-black top-0 left-0 px-10   py-10  z-10 max-[1030px]:flex justify-center items-center max-[500px]:w-3/4 hidden transition-transform ${openSidebar ?  "translate-x-0" : "-translate-x-full"}`}>
                    <ul className="flex flex-col gap-4 text-white">
                        <li>Home</li>
                        <li>About</li>
                        <li>Pages</li>
                        <li>Shop</li>
                        <li>Projects</li>
                        <li>News</li>
                    </ul>
                </div>
            </nav>
        </div>     
       
         
    )

}