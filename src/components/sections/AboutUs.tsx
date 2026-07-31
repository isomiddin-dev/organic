import {  ArrowRight } from "lucide-react"
import aboutImg from "../../assets/img/HomePage/aboutus/citruc.svg"
import saladImg from "../../assets/img/HomePage/aboutus/icon.svg"
import mailImg from "../../assets/img/HomePage/aboutus/icon2.svg"



export default function AboutUs() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-10 grid grid-cols-2 gap-10 items-center max-[770px]:grid-cols-1">

                <img src={aboutImg} alt=" " className="w-full h-full object-cover rounded-2xl max-[770px]:hidden" />

                <div>
                    <p className="font-yellowtail font-normal text-3xl text-[#7EB693]">About Us</p>

                    <h1 className="font-roboto font-extrabold text-4xl text-[#274C5B] mt-2 max-[400px]:text-3xl">
                        We Believe in Working Accredited Farmers
                    </h1>

                    <p className="font-roboto text-sm text-neutral-500 mt-4">
                        Simply dummy text of the printing and typesetting industry. Lorem had ceased to been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.
                    </p>

                    <div className="flex items-start gap-4 mt-8">
                        <div className="bg-white shadow-md rounded-xl w-12 h-12 flex items-center justify-center">
                            <img src={saladImg} alt="" />
                        </div>

                        <div>
                            <h3 className="font-roboto font-bold text-base text-[#274C5B]">Organic Foods Only</h3>

                            <p className="font-roboto text-sm text-neutral-500 mt-1">
                                Simply dummy text of the printing and typesetting industry. Lorem Ipsum
                            </p>
                        </div>

                    </div>

                    <div className="flex items-start gap-4 mt-6">
                        <div className="bg-white shadow-md rounded-xl w-12 h-12 flex items-center justify-center">
                            <img src={mailImg} alt="" />
                        </div>

                        <div>
                            <h3 className="font-roboto font-bold text-base text-[#274C5B]">Quality Standards</h3>

                            <p className="font-roboto text-sm text-neutral-500 mt-1">
                                Simply dummy text of the printing and typesetting industry. Lorem Ipsum
                            </p>
                        </div>
                    </div>

                    <button className="flex items-center gap-3 bg-[#274C5B] text-white font-roboto font-semibold text-sm px-5 py-3 rounded-xl mt-8">
                        Shop Now
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20">
                            <ArrowRight className="w-3.5 h-3.5 text-white" />
                        </span>
                    </button>
                </div>

            </div>
        </section>
    )
}