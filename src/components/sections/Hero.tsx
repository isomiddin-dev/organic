import { ArrowRight } from "lucide-react";

 

export default function Hero() {  
    return (
        <section className="bg-[url('assets/img/HomePage/hero/hero-bg.svg')] bg-cover bg-no-repeat mix-blend-multiply ">
          <div className="container mx-auto px-25 py-30 max-[800px]:px-15 ">
                <h4 className="font-yellowtail font-normal text-[#68A47F] text-4xl">100% Natural Food</h4>

                <h1 className="font-roboto font-extrabold max-w-117 mt-4 mb-3 leading-20 text-[#274C5B] text-7xl max-[500px]:leading-13 max-[500px]:text-5xl max-[400px]:text-4xl">Choose the best healthier way of life</h1>

                <button 
                  className="bg-[#EFD372] text-[#274C5B] hover:bg-white border border-white hover:gap-5 hover:border-black gap-3 text-xl px-10 py-7 max-[500px]:px-6 max-[500px]:py-3 rounded-2xl flex items-center">
                    Explore Now

                    <ArrowRight 
                        className="w-5 h-5 rounded-full px-1 text-white bg-[#335B6B]"
                    />
                </button>

          </div>
        </section>
    )
}
