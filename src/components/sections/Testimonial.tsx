import { Star } from "lucide-react"
import saraAvatar from "../../assets/img/HomePage/testimonial/sara.svg"

export default function Testimonial() {
    return (
        <section
            className=" bg-[url('assets/img/HomePage/testimonial/testimonial-bg.svg')]  bg-cover bg-center py-24"
        >
            <div className="container mx-auto px-10">

                <div className="max-w-xl mx-auto text-center">
                    <p className="font-yellowtail font-normal text-3xl text-[#7EB693]">
                        Testimonial
                    </p>

                    <h1 className="font-roboto font-extrabold text-4xl text-[#274C5B] mt-2 max-[500px]:text-3xl">
                        What Our Customer Saying?
                    </h1>

                    <img
                        src={saraAvatar}
                        alt="Sara Taylor"
                        className="w-16 h-16 rounded-full object-cover mx-auto mt-8"
                    />

                    <div className="flex justify-center gap-1 mt-3">
                        <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                        <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                        <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                        <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                        <Star className="w-4 h-4 text-yellow-400 fill-amber-400" />
                    </div>

                    <p className="font-roboto text-sm text-neutral-500 mt-4 leading-relaxed">
                        Simply dummy text of the printing and typesetting industry. Lorem Ipsum simply dummy
                        text of the printing and typesetting industry. Lorem Ipsum has been.
                    </p>

                    <h3 className="font-roboto font-bold text-base text-[#274C5B] mt-6">
                        Sara Taylor
                    </h3>
                    <p className="font-roboto text-sm text-neutral-400">Consumer</p>

                    <div className="flex justify-center gap-1 mt-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-300"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-300"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-300"></span>
                    </div>
                </div>

                <div className="border-t border-neutral-200 max-w-3xl mx-auto mt-10"></div>

                <div className="grid grid-cols-4 max-w-xl gap-3 mx-auto text-center mt-10 max-[600px]:grid-cols-3 max-[470px]:grid-cols-2">

                    <div className="w-30 h-30 rounded-full border-2 border-[#7EB693] flex flex-col items-center justify-center text-center">
                        <h2 className="font-roboto font-extrabold text-2xl text-[#274C5B]">100%</h2>
                        <p className="font-roboto text-xs text-neutral-500 mt-1">Organic</p>
                    </div>
        
                    <div className="w-30 h-30 rounded-full border-2 border-[#7EB693] flex flex-col items-center justify-center text-center">
                        <h2 className="font-roboto font-extrabold text-2xl text-[#274C5B]">285</h2>
                        <p className="font-roboto text-xs text-neutral-500 mt-1">Active Product</p>
                    </div>

                    <div className="w-30 h-30 rounded-full border-2 border-[#7EB693] flex flex-col items-center justify-center text-center">
                        <h2 className="font-roboto font-extrabold text-2xl text-[#274C5B]">350+</h2>
                        <p className="font-roboto text-xs text-neutral-500 mt-1">Organic Orchads</p>
                    </div>

                    <div className="w-30 h-30 rounded-full border-2 border-[#7EB693] flex flex-col items-center justify-center text-center">
                        <h2 className="font-roboto font-extrabold text-2xl text-[#274C5B]">25+</h2>
                        <p className="font-roboto text-xs text-neutral-500 mt-1">Years of Farming</p>
                    </div>

                </div>

            </div>
        </section>
    )
}