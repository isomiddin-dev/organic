import { Star } from "lucide-react"
import Subscribe from "../sections/Subscribe" 
import broccoli from "../../assets/img/HomePage/categories/broccoli.svg"

export default function ShopPage(){
       
     return(
      <>
       
            <section className="bg-[url('assets/img/ShopPage/hero/shop-bg.svg')] bg-cover bg-no-repeat ">
                <div className="container mx-auto text-center py-50">
                    <h1 className="text-[#274C5B] text-7xl font-roboto font-extrabold">Shop</h1>
                </div>
            </section>
       
            <section className="container mx-auto mt-20  mb-20">
                    <div className="px-40 grid grid-cols-4 gap-3 mt-8 max-[1280px]:grid-cols-3 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1 max-[600px]:px-20 max-[400px]:px-10  ">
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                             </div>
                         </div>
                    </div>
                    {/* 9   */}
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                             </div>
                         </div>
                    </div>
                    {/* 10   */}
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                             </div>
                         </div>
                    </div>
                   {/* 11 */}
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                             </div>
                         </div>
                    </div>
                    {/* 12 */}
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
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                              <Star className="w-5 h-5 text-yellow-400 fill-amber-400 max-[1024px]:w-3 max-[1024px]:h-3" />
                             </div>
                         </div>
                    </div>


                    </div>  
            </section>
        <Subscribe></Subscribe>
      </>
     )
}