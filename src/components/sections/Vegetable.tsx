import { ArrowRight, Star } from "lucide-react"
import onion from "../../assets/img/HomePage/vegetable/onion.svg"

export default function  Vegetable() {  
    return (
        <section className="bg-[#274C5B]   mt-20 py-20 ">
            <div className="container mx-auto px-10 max-[1280px]:px-5">

                {/* head qatori */}
                <div className="flex items-center  justify-between max-[770px]:flex-col">

                        
                    <div>
                        <h4 className="font-yellowtail font-normal text-4xl text-[#7EB693]">Offer</h4>

                        <h1 className="font-roboto font-extrabold text-5xl text-white mt-2">We Offer Organic For You</h1>
                    </div>

                     <button 
                         className="bg-[#EFD372]  mt-5 text-[#274C5B] hover:bg-white border border-white font-roboto font-bold  hover:border-black gap-3 text-sm px-3 py-4  rounded-xl flex items-center">
                    View All Product

                    <ArrowRight 
                        className="w-5 h-5 rounded-full px-1 text-white bg-[#335B6B]"
                    />
                     </button>
                     
                </div>

                <div className=" grid grid-cols-4 gap-3 mt-10 max-[1200px]:grid-cols-3 max-[870px]:grid-cols-2 max-[600px]:grid-cols-1   ">
                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                           Vegetable
                       </span>

                        <img 
                            src={onion} 
                            className="w-full h-56 object-contain mix-blend-multiply"
                            alt="Calabrese Broccoli" 
                        />

                        <h1 className="font-roboto font-semibold text-xl text-[#274C5B] mt-3">
                            Calabrese Broccoli
                        </h1>

                         <div className="border-t border-neutral-200 my-2"></div>

                        <div className="flex justify-between items-center py-2">
                             <p className="font-bold text-lg text-[#274C5B]">
                                <span className="text-sm text-neutral-400 mr-2 line-through font-roboto font-semibold">
                                    $20.00
                                </span>
                             $13.00
                             </p>

                            <div className="flex">
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>

                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                           Vegetable
                       </span>

                        <img 
                            src={onion} 
                            className="w-full h-56 object-contain mix-blend-multiply"
                            alt="Calabrese Broccoli" 
                        />

                        <h1 className="font-roboto font-semibold text-xl text-[#274C5B] mt-3">
                            Calabrese Broccoli
                        </h1>

                         <div className="border-t border-neutral-200 my-2"></div>

                        <div className="flex justify-between items-center py-2">
                             <p className="font-bold text-lg text-[#274C5B]">
                                <span className="text-sm text-neutral-400 mr-2 line-through font-roboto font-semibold">
                                    $20.00
                                </span>
                             $13.00
                             </p>

                            <div className="flex">
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>

                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                           Vegetable
                       </span>

                        <img 
                            src={onion} 
                            className="w-full h-56 object-contain mix-blend-multiply"
                            alt="Calabrese Broccoli" 
                        />

                        <h1 className="font-roboto font-semibold text-xl text-[#274C5B] mt-3">
                            Calabrese Broccoli
                        </h1>

                         <div className="border-t border-neutral-200 my-2"></div>

                        <div className="flex justify-between items-center py-2">
                             <p className="font-bold text-lg text-[#274C5B]">
                                <span className="text-sm text-neutral-400 mr-2 line-through font-roboto font-semibold">
                                    $20.00
                                </span>
                             $13.00
                             </p>

                            <div className="flex">
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>

                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                           Vegetable
                       </span>

                        <img 
                            src={onion} 
                            className="w-full h-56 object-contain mix-blend-multiply"
                            alt="Calabrese Broccoli" 
                        />

                        <h1 className="font-roboto font-semibold text-xl text-[#274C5B] mt-3">
                            Calabrese Broccoli
                        </h1>

                         <div className="border-t border-neutral-200 my-2"></div>

                        <div className="flex justify-between items-center py-2">
                             <p className="font-bold text-lg text-[#274C5B]">
                                <span className="text-sm text-neutral-400 mr-2 line-through font-roboto font-semibold">
                                    $20.00
                                </span>
                             $13.00
                             </p>

                            <div className="flex">
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-4 h-4 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>               
                </div>                 

            </div>
        </section>
    )
}
