import { ArrowRight, Star } from "lucide-react"
import broccoli from "../../assets/img/HomePage/categories/broccoli.svg"

export default function  Categories() {  
    return (
        <section className="container mx-auto  mt-20 py-20 ">
            <div className="">
                <div className="text-center">
                    <h4 className="font-yellowtail font-normal text-4xl text-[#7EB693]">Categories</h4>

                    <h1 className="font-roboto font-extrabold text-5xl text-[#274C5B]">Our Products</h1>
                </div>

                <div className="px-10 grid grid-cols-4 gap-3 mt-8 max-[1200px]:grid-cols-3 max-[870px]:grid-cols-2 max-[600px]:grid-cols-1   ">
                    {/* 1 */}
                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                          Vegetable
                       </span>

                        <img 
                            src={broccoli} 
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>
                    {/* 2 */}
                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                         Vegetable
                       </span>

                        <img 
                            src={broccoli} 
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
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>
                       {/* 3 */}
                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
            Vegetable
                       </span>

                        <img 
                            src={broccoli} 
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
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>
                        {/* 4 */}
                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
            Vegetable
                       </span>

                        <img 
                            src={broccoli} 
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
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>     

                    {/* 5 */}
                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                            Vegetable
                       </span>

                        <img 
                            src={broccoli} 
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
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>       
                        {/* 6 */}
                    <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                            Vegetable
                       </span>

                        <img 
                            src={broccoli} 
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
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>     
                            {/* 7 */}
                     <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                            Vegetable
                       </span>

                        <img 
                            src={broccoli} 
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
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>       

                    {/* 8 */}
                     <div className="bg-neutral-100 relative px-5 pt-5 rounded-xl">
                       <span className="absolute top-4 left-4 bg-[#274C5B] text-white text-xs font-poppins font-medium px-4 py-2 rounded-xl z-10">
                            Vegetable
                       </span>

                        <img 
                            src={broccoli} 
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
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                                 <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[350px]:w-3 max-[350px]:h-3" />
                             </div>
                         </div>
                    </div>    
                   
                </div>  

                <div className="flex  justify-center mt-10">
                <button 
                  className="bg-[#274C5B] text-center text-white hover:bg-white border border-white hover:text-black  hover:border-black gap-3 text-sm px-7 py-4  rounded-xl flex items-center">
                  Load More

                    <ArrowRight 
                        className="w-5 h-5 rounded-full px-1 text-white bg-[#335B6B]"
                    />
                </button>
            </div>

            </div>
        </section>
    )
}
