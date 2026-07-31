import { ArrowRight, User } from "lucide-react"
import cabbageImg from "../../assets/img/HomePage/news/cabbage.svg"
import tomatoImg from "../../assets/img/HomePage/news/tomato.svg"

export default function News() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-10">
                    {/* head qatori */}
                <div className="flex max-[770px]:flex-col justify-between items-center">
                    <div>
                        <p className="font-yellowtail font-normal text-3xl text-[#7EB693]">News</p>

                        <h1 className="font-roboto font-extrabold text-4xl text-[#274C5B] mt-2 max-w-md max-[770px]:text-3xl max-[425px]:text-2xl">
                            Discover weekly content about organic food, & more
                        </h1>
                    </div>

                    <button 
                        className="flex  max-[770px]:mt-3 items-center gap-3 border border-[#274C5B] text-[#274C5B] font-roboto font-semibold text-sm px-5 py-3 rounded-xl">
                        More News
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#274C5B]">
                            <ArrowRight className="w-3.5 h-3.5 text-white" />
                        </span>
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-8 mt-14 max-[800px]:grid-cols-1">
                    
                    <div className="relative">
                        <img src={cabbageImg} alt="" className="w-full h-72 object-cover rounded-2xl" />
                    
                        {/* date */}
                        <div className="absolute top-5 left-5 bg-white rounded-full w-14 h-14 flex flex-col items-center justify-center text-center">
                            <span className="font-roboto font-bold text-sm text-[#274C5B]">25</span>
                            <span className="font-roboto text-[10px] text-neutral-400">Nov</span>
                        </div>
                    
                        <div className="relative z-10 bg-white rounded-2xl p-6 mx-6 -mt-20">
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-[#EFD372]" />
                                <span className="font-roboto text-xs text-neutral-500">By Rachi Card</span>
                            </div>
                    
                            <h3 className="font-roboto font-bold text-lg text-[#274C5B] mt-3 max-[425px]:text-sm">
                                The Benefits of Vitamin D & How to Get It
                            </h3>
                    
                            <p className="font-roboto text-sm text-neutral-500 mt-2 max-[425px]:text-xs">
                                Simply dummy text of the printing and typesetting industry. Lorem Ipsum
                            </p>
                    
                            <button className="flex items-center gap-3 bg-[#EFD372] text-[#274C5B] font-roboto font-semibold text-sm px-4 py-2 rounded-xl mt-5">
                                Read More
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#274C5B]">
                                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                                </span>
                            </button>
                        </div>
                    </div>
                    
                    <div className="relative">
                        <img src={tomatoImg} alt="" className="w-full h-72 object-cover rounded-2xl" />
                    
                        {/* date */}
                        <div className="absolute top-5 left-5 bg-white rounded-full w-14 h-14 flex flex-col items-center justify-center text-center">
                            <span className="font-roboto font-bold text-sm text-[#274C5B]">25</span>
                            <span className="font-roboto text-[10px] text-neutral-400">Nov</span>
                        </div>
                    
                        <div className="relative z-10 bg-white rounded-2xl p-6 mx-6 -mt-20">
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-[#EFD372]" />
                                <span className="font-roboto text-xs text-neutral-500">By Rachi Card</span>
                            </div>
                    
                            <h3 className="font-roboto font-bold text-lg text-[#274C5B] mt-3 max-[425px]:text-sm">
                                Our Favourite Summertime Tommeto
                            </h3>
                    
                            <p className="font-roboto text-sm text-neutral-500 mt-2 max-[425px]:text-xs">
                                Simply dummy text of the printing and typesetting industry. Lorem Ipsum
                            </p>
                    
                            <button className="flex items-center gap-3 bg-[#EFD372] text-[#274C5B] font-roboto font-semibold text-sm px-4 py-2 rounded-xl mt-5">
                                Read More
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#274C5B]">
                                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                                </span>
                            </button>
                        </div>
                    </div>

                 </div>

            </div>
        </section>
    )
}