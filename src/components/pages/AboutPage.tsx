import Subscribe from "../sections/Subscribe" 
import plateSalad from "../../assets/img/AboutPage/aboutus/plate-salad.svg"
import tractor from "../../assets/img/AboutPage/aboutus/Tractor.svg"
import  factory from "../../assets/img/AboutPage/aboutus/factory.svg"
import { ArrowRight } from "lucide-react"

import natural from "../../assets/img/AboutPage/natural/natural.svg"
import cart from "../../assets/img/AboutPage/natural/cart.svg"
import leaf from "../../assets/img/AboutPage/natural/leaf.svg"
import time from "../../assets/img/AboutPage/natural/time.svg"
import security from "../../assets/img/AboutPage/natural/security.svg"

import lorenzo from "../../assets/img/AboutPage/experts/loreno.svg"
import insta from "../../assets/img/AboutPage/experts/Insta.svg"
import twiter from "../../assets/img/AboutPage/experts/Twiter.svg"
import fb from "../../assets/img/AboutPage/experts/Fb.svg"

import pomegranate from "../../assets/img/pomegranate.svg"


export default function AboutPage(){
       


     return(
      <>
        <section className="bg-[url('assets/img/AboutPage/hero/hero-bg.svg')] bg-cover bg-no-repeat ">
                <div className="container mx-auto text-center py-50">
                    <h1 className="text-[#274C5B] text-7xl font-roboto font-extrabold">About Us</h1>
                </div>
        </section>

        <section className="py-24 bg-white font-roboto overflow-hidden">
            <div className="container mx-auto px-4 flex max-[768px]:flex-col  items-center max-[768px]:gap-12 gap-20">
                
                {/* Chap tomon */}
                <div className="max-[768px]:w-full w-1/2 flex justify-center">
                    <img 
                        src={plateSalad} 
                        alt="" 
                        className="w-full max-w-lg object-contain"
                    />
                </div>

                {/* O'ng tomon */}
                <div className="max-[768px]:w-full w-1/2 max-w-xl">
                {/* head qismi */}
                    <p className="font-yellowtail text-3xl text-[#7EB693] mb-2">
                        About Us
                    </p>

                    <h2 className="font-extrabold max-[768px]:text-4xl  text-5xl text-[#274C5B] mb-6 leading-tight">
                        We do Creative <br className="hidden md:block" /> Things for Success
                    </h2>
                    
                    {/* middle qismi */}
                    <div className="text-[#525C60]  pt-5 mb-8 leading-relaxed">
                        <p>
                            Simply dummy text of the printing and typesetting industry. Lorem had ceased 
                            to been the industry's standard dummy text ever since the 1500s, when an 
                            unknown printer took a galley.
                        </p>

                        <p className="pt-5">
                            Simply dummy text of the printing and typesetting industry. Lorem had ceased 
                            to been the industry's standard dummy text ever since the 1500s, when an 
                            unknown printer took a galley.
                        </p>

                    </div>
 

                    <div className="flex max-[640px]:flex-col  gap-6 mb-10">
                       {/* Tractor qismi */}
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 flex items-center justify-center">
                                <img 
                                    src={tractor} 
                                    alt="Tractor Icon" 
                                    className="w-full h-full object-contain" 
                                />
                            </div>
                            
                            <span className="font-extrabold font-roboto text-lg text-[#274C5B] max-w-[120px] leading-tight">
                                Modern Agriculture Equipment
                            </span>
                        </div>
                        
                        {/* Factory qismi */}
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 flex items-center justify-center">
                                <img 
                                    src={factory} 
                                    alt=" " 
                                    className="w-full h-full object-contain" 
                                />
                            </div>

                            <span className="font-extrabold text-lg text-[#274C5B] max-w-[120px] leading-tight">
                                No growth hormones are used
                            </span>

                        </div>
                    </div>

                    {/* button */}
                    <button className="bg-[#274C5B] hover:bg-[#1e3b47] text-white font-bold py-4 px-8 rounded-2xl flex items-center gap-3  ">
                        Explore More
                        <div className="bg-[#335B6A] rounded-full p-1 ml-1 flex items-center justify-center">
                            <ArrowRight size={18} strokeWidth={2.5} />
                        </div>
                    </button>
                </div>
            </div>
        </section>

        <section className="py-24 bg-[#F9F8F8] font-roboto">
          <div className="container mx-auto px-4">
        
      
           <div className="flex max-[768px]:flex-col items-center max-[1024px]:gap-12 gap-20 mb-24">
            
            {/* Chap tomon */}
            <div className="max-[768px]:w-full w-1/2 max-w-xl">
                <p className="font-yellowtail text-3xl text-[#7EB693] mb-2">
                    Why Choose us?
                </p>

                <h2 className="font-extrabold max-[768px]:text-4xl  text-5xl text-[#274C5B] mb-6 leading-tight">
                    We do not buy from the open market & traders.
                </h2>

                <p className="text-[#525C60] mb-8 leading-relaxed">
                    Simply dummy text of the printing and typesetting industry. Lorem had ceased 
                    to been the industry's standard the 1500s, when an unknown
                </p>

                {/* Ro'yxat elementlari */}
                <div className="">
                    <div>
                        <div className="inline-flex items-center gap-3 bg-[#ECECEC] rounded-full py-3 px-6 mb-3">
                            <div className="w-4 h-4 rounded-full border-4 border-[#7EB693]"></div>
                            <span className="font-bold text-[#274C5B]">100% Natural Product</span>
                        </div>
                        
                        <p className="text-[#525C60] text-sm ml-6 pl-5 max-w-xs leading-relaxed">
                            Simply dummy text of the printing and typesetting industry Lorem Ipsum
                        </p>
                        
                    </div>

                    <div className="pt-5">
                        <div className="inline-flex items-center gap-3 bg-[#ECECEC] rounded-full py-3 px-6 mb-3">
                            <div className="w-4 h-4 rounded-full border-4 border-[#7EB693]"></div>
                            <span className="font-bold text-[#274C5B]">Increases resistance</span>
                        </div>

                        <p className="text-[#525C60] text-sm ml-6 pl-5 max-w-xs leading-relaxed">
                            Filling, and temptingly healthy, our Biona Organic Granola with Wild Berries is just the thing
                        </p>
                        
                    </div>
                </div>
            </div>

            {/* O'ng tomon: Rasm */}
            <div className="max-[768px]:w-full  w-1/2 flex justify-center">
                <img 
                    src={natural} 
                    alt=" " 
                    className="w-full max-w-lg object-contain"
                />
            </div>
            </div>

        {/*  Cards */}
          <div className="grid max-[640px]:grid-cols-1  max-[1024px]:grid-cols-2  grid-cols-4 gap-6 max-w-6xl mx-auto">
            
            {/* Card 1 */}
            <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center  ">
                <div className="w-16 h-16 bg-[#F9F8F8] rounded-2xl flex items-center justify-center mb-4">
                    <img src={cart} alt="Return Policy Icon" className="w-8 h-8 object-contain" />
                </div>
                
                <h3 className="font-bold text-[#274C5B] text-xl mb-3">Return Policy</h3>

                <p className="text-[#525C60] text-sm leading-relaxed">
                    Simply dummy text of the printintypesetting industry.
                </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center  ">
                <div className="w-16 h-16 bg-[#F9F8F8] rounded-2xl flex items-center justify-center mb-4">
                    <img src={leaf} alt="100% Fresh Icon" className="w-8 h-8 object-contain" />
                </div>

                <h3 className="font-bold text-[#274C5B] text-xl mb-3">100% Fresh</h3>

                <p className="text-[#525C60] text-sm leading-relaxed">
                    Simply dummy text of the printintypesetting industry.
                </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center  ">
                <div className="w-16 h-16 bg-[#F9F8F8] rounded-2xl flex items-center justify-center mb-4">
                    <img src={time} alt="" className="w-8 h-8 object-contain" />
                </div>

                <h3 className="font-bold text-[#274C5B] text-xl mb-3">Support 24/7</h3>

                <p className="text-[#525C60] text-sm leading-relaxed">
                    Simply dummy text of the printintypesetting industry.
                </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center  ">
                <div className="w-16 h-16 bg-[#F9F8F8] rounded-2xl flex items-center justify-center mb-4">
                    <img src={security} alt="" className="w-8 h-8 object-contain" />
                </div>

                <h3 className="font-bold text-[#274C5B] text-xl mb-3">Secured Payment</h3>

                <p className="text-[#525C60] text-sm leading-relaxed">
                    Simply dummy text of the printintypesetting industry.
                </p>
            </div>

          </div>

          </div>
        </section>

         <section className="py-24 bg-white font-roboto">
    <div className="container mx-auto px-4 flex flex-col items-center">

        {/* head qismi */}
        <div className="text-center max-w-2xl mb-16">
            <p className="font-yellowtail text-3xl text-[#7EB693] mb-2">Team</p>

            <h2 className="font-extrabold max-[768px]:text-4xl text-5xl text-[#274C5B] mb-4">
                Our Organic Experts
            </h2>

            <p className="text-[#525C60] leading-relaxed">
                Simply dummy text of the printing and typesetting industry. Lorem had ceased to been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.
            </p>
        </div>

        {/*  Cards qatori */}
        <div className="grid max-[768px]:grid-cols-1 grid-cols-3 max-[1024px]:gap-6 gap-8 max-w-6xl w-full">

            {/* Card 1 */}
            <div className="bg-white rounded-2xl  overflow-hidden ">
                <img 
                    src={lorenzo} 
                    alt="" 
                    className="w-full  object-cover" 
                />

                <div className=" max-[768px]:p-6 p-8 flex justify-between items-end bg-neutral-100 ">
                    <div>
                        <h3 className="font-extrabold text-[#274C5B]  max-[768px]:text-xl  text-2xl mb-1">Marianne Loreno</h3>
                        <p className="font-yellowtail text-[#7EB693] text-xl">Designer</p>
                    </div>

                    <div className="flex items-center  max-[768px]:gap-3  gap-4 pb-1">
                        <img src={fb} alt=""     className=" max-[768px]:w-4  max-[768px]:h-4 w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity" />
                        <img src={twiter} alt=""  className=" max-[768px]:w-4  max-[768px]:h-4 w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity" />
                    </div>
                    
                </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl overflow-hidden ">
                <img 
                    src={lorenzo} 
                    alt=" " 
                    className="w-full  object-cover" 
                />

                <div className=" max-[768px]:p-6 p-8 flex justify-between items-end bg-white">
                    <div>
                        <h3 className="font-extrabold text-[#274C5B]  max-[768px]:text-xl  text-2xl mb-1">Marianne Loreno</h3>
                        <p className="font-yellowtail text-[#7EB693] text-xl">Designer</p>
                    </div>

                    <div className="flex items-center  max-[768px]:gap-3  gap-4 pb-1">
                        <img src={insta} alt="Instagram" className=" max-[768px]:w-4  max-[768px]:h-4 w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity" />
                        <img src={fb} alt="Facebook"     className=" max-[768px]:w-4  max-[768px]:h-4 w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity" />
                        <img src={twiter} alt="Twitter"  className=" max-[768px]:w-4  max-[768px]:h-4 w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity" />
                    </div>

                </div>
            </div>

            {/* Card 3 */}
             <div className="bg-white rounded-2xl  overflow-hidden ">
                <img 
                    src={lorenzo} 
                    alt="M " 
                    className="w-full  object-cover" 
                />

                <div className=" max-[768px]:p-6 p-8 flex justify-between items-end bg-neutral-100 ">
                    <div>
                        <h3 className="font-extrabold text-[#274C5B]  max-[768px]:text-xl  text-2xl mb-1">Marianne Loreno</h3>
                        <p className="font-yellowtail text-[#7EB693] text-xl">Designer</p>
                    </div>

                    <div className="flex items-center  max-[768px]:gap-3  gap-4 pb-1">
                        <img src={insta} alt="Instagram" className=" max-[768px]:w-4  max-[768px]:h-4 w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity" />
                        <img src={fb} alt="Facebook"     className=" max-[768px]:w-4  max-[768px]:h-4 w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity" />
                        <img src={twiter} alt="Twitter"  className=" max-[768px]:w-4  max-[768px]:h-4 w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity" />
                    </div>
                    
                </div>
            </div>


        </div>

    </div>
          </section>

        <section className="py-24 bg-[#274C5B] font-roboto">
          <div className="container mx-auto px-4">
        
        {/* Sarlavha qismi */}
           <div className="text-center mb-16">
              <p className="font-yellowtail text-3xl text-[#7EB693] mb-2">About Us</p>

              <h2 className="font-extrabold max-[768px]:text-4xl text-5xl text-white">
                  What We Offer for You
              </h2>
            </div>

        {/*  Cards  */}
            <div className="grid  max-[640px]:grid-cols-1 max-[1024px]:grid-cols-2 grid-cols-4 gap-6 max-w-6xl mx-auto">
            
            {/* Card 1 */}
            <div className="flex flex-col items-center text-center">
                <div className="bg-white rounded-3xl w-full   flex items-center justify-center max-[768px]:p-6 p-8 mb-5">
                    <img 
                        src={pomegranate} 
                        alt=" " 
                        className="w-full h-full object-contain" 
                    />
                </div>

                <h3 className="font-medium text-white max-[640px]:text-lg text-xl">Fruits</h3>
            </div>

            {/* Card 2 */}
             <div className="flex flex-col items-center text-center">
                <div className="bg-white rounded-3xl w-full   flex items-center justify-center max-[768px]:p-6 p-8 mb-5">
                    <img 
                        src={pomegranate} 
                        alt=" " 
                        className="w-full h-full object-contain" 
                    />
                </div>

                <h3 className="font-medium text-white max-[640px]:text-lg text-xl">Fruits</h3>
            </div>

            {/* Card 3 */}
             <div className="flex flex-col items-center text-center">
                <div className="bg-white rounded-3xl w-full   flex items-center justify-center max-[768px]:p-6 p-8 mb-5">
                    <img 
                        src={pomegranate} 
                        alt=" " 
                        className="w-full h-full object-contain" 
                    />
                </div>

                <h3 className="font-medium text-white max-[640px]:text-lg text-xl">Fruits</h3>
            </div>

            {/* Card 4 */}
             <div className="flex flex-col items-center text-center">
                <div className="bg-white rounded-3xl w-full   flex items-center justify-center max-[768px]:p-6 p-8 mb-5">
                    <img 
                        src={pomegranate} 
                        alt=" " 
                        className="w-full h-full object-contain" 
                    />
                </div>

                <h3 className="font-medium text-white max-[640px]:text-lg text-xl">Fruits</h3>
            </div>

            </div>

          </div>
        </section>

       <Subscribe></Subscribe>
      </>
     )
}