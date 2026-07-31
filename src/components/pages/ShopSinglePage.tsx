import { ArrowRight, Star } from "lucide-react"
import Subscribe from "../sections/Subscribe" 
import broccoli from "../../assets/img/HomePage/categories/broccoli.svg"
import millets from "../../assets/img/ShopSinglePage/millets/millets.svg"


export default function ShopSinglePage(){
       
     return(
      <>
       
            <section className="bg-[url('assets/img/ShopPage/hero/shop-bg.svg')] bg-cover bg-no-repeat ">
                <div className="container mx-auto text-center py-50">
                    <h1 className="text-[#274C5B] text-7xl font-roboto font-extrabold">Shop Single</h1>
                </div>
            </section>

            <section className="container mx-auto mt-20  mb-20">
                <div className="grid grid-cols-2 max-[600px]:grid-cols-1 px-5">
                    <div>
                        <img src={millets} alt="" />
                    </div>

                    <div className=" ">
                        <h1 className="font-roboto font-extrabold text-4xl text-[#274C5B] max-[500px]:text-3xl">
                        Health Pistachios
                        </h1>

                        <div className="flex  gap-1 mt-3">
                            <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                            <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                            <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                            <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                            <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                         </div>

                           <p className="font-bold text-lg mt-3 text-[#274C5B]">
                                <span className="text-sm text-neutral-400 mr-2 line-through font-roboto font-semibold">
                                  $20.00
                                </span>
                             $13.00
                            </p>

                            <p className="font-roboto font-normal max-w-130 text-lg text-neutral-500 mt-4 leading-relaxed">
                                Simply dummy text of the printing and typesetting industry. Lorem had
                                 ceased to been the industry's standard dummy text ever since the 1500s,
                                 when an unknown printer took a galley.
                            </p>

                            <div className="flex  items-center mt-8 gap-10 max-[1024px]:gap-5 max-[768px]:flex-col">
                                <span className="font-roboto font-bold text-lg text-[#274C5B]">Quantity :</span>
    
                                <div className="font-roboto font-bold text-lg text-[#274C5B] border rounded-2xl px-13 py-4 max-[1024px]:px-8">1</div>
    
                                  <button 
                                   className="bg-[#274C5B] text-center text-white hover:bg-white border border-white hover:text-black  hover:border-black gap-3 text-sm px-7 py-4 max-[1024px]:px-5 rounded-xl flex items-center">
                                        Add To Cart
    
                                   <ArrowRight 
                                     className="w-5 h-5 rounded-full px-1 text-white bg-[#335B6B]"
                                    />
                                  </button>
                            </div>

                    </div>
                </div>
            </section>

            <section className="container mx-auto  ">
                <div className="text-center ">
                    <div className=" max-[640px]:flex max-[640px]:flex-col max-[640px]:px-5 gap-5">
                        <span className=" bg-[#274C5B] rounded-2xl px-14 py-6 font-roboto font-bold text-2xl text-white max-[360px]:text-xl">Product Description</span>
    
                        <span className=" bg-[#EFF6F1] ml-5 max-[640px]:ml-0 rounded-2xl px-14 py-6 text-[#274C5B] font-roboto font-bold text-2xl max-[360px]:text-xl">Product Description</span>
                    </div>
    
                    <p className="ml-20 font-roboto font-normal text-lg text-[#525C60] mt-10 max-w-240 max-[640px]:ml-10 max-[550px]:ml-5  ">
                        Welcome to the world of natural and organic. Here you can discover the bounty of nature. 
                        We have grown on the principles of health, ecology, and care. We aim to give our customers a healthy chemical-free meal for perfect nutrition. 
                        It offers about 8–10% carbs. Simple sugars — such as glucose and fructose — make up 70% and 80% of the carbs in raw.
                    </p>
                </div>
            </section>

            <section className="container mx-auto mt-20  mb-20">
                 <div className="text-center">
                    <h1 className="font-roboto font-extrabold text-5xl text-[#274C5B]">Related Products</h1>
                </div>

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

                </div>  
            </section>
        <Subscribe></Subscribe>
      </>
     )
}