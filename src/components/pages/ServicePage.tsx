import { ArrowRight, Play } from "lucide-react"
import pistachioImg from "../../assets/img/ServicePage/agriculture/pistachio.svg"
import milk from "../../assets/img/ServicePage/pistachio/milk.svg"
import store from "../../assets/img/ServicePage/pistachio/store.svg"
import truck from "../../assets/img/ServicePage/pistachio/truck.svg"
import leaf from "../../assets/img/ServicePage/pistachio/leaf.svg"
import potato from "../../assets/img/ServicePage/pistachio/potato.svg"
import beet from "../../assets/img/ServicePage/pistachio/beet.svg"


export default function ServiePage() {
    return (
        <>

        <section className="bg-[url('assets/img/ServicePage/hero/hero-bg.svg')] bg-cover bg-no-repeat ">
            <div className="container mx-auto text-center py-60">
                <h1 className="text-7xl font-roboto font-extrabold text-[#274C5B]">Services</h1>
            </div>
        </section>

<section className="py-24 max-[768px]:py-16">
    <div className="container mx-auto px-10 max-[768px]:px-5">
        {/* head */}
        <div className="text-center">
            <p className="font-yellowtail font-normal text-3xl max-[768px]:text-2xl text-[#7EB693]">What we Grow</p>

            <h1 className="font-roboto font-extrabold text-4xl max-[768px]:text-3xl text-[#274C5B] mt-2 ">
                Better Agriculture for Better Future
            </h1>
        </div>

        <div className="grid grid-cols-3 max-[1024px]:grid-cols-1 gap-10 max-[1024px]:gap-16 items-center mt-16 max-[768px]:mt-10">

            {/* left side  */}
            <div className="flex flex-col gap-16 max-[768px]:gap-10 items-end max-[1024px]:items-center text-right max-[1024px]:text-center">
                <div>
                    <img src={milk} alt="" />

                    <h3 className="font-roboto font-bold text-base text-[#274C5B] mt-3">Dairy Products</h3>

                    <p className="font-roboto text-sm text-neutral-500 mt-2">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accustium doloremqlaudantium. Sed ut perspiciatis
                    </p>
                </div>

                <div>
                    <img src={store} alt="" />

                    <h3 className="font-roboto font-bold text-base text-[#274C5B] mt-3">Store Services</h3>

                    <p className="font-roboto text-sm text-neutral-500 mt-2">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accustium doloremqlaudantium. Sed ut perspiciatis
                    </p>
                </div>

                <div>
                    <img src={truck} alt="" />

                    <h3 className="font-roboto font-bold text-base text-[#274C5B] mt-3">Delivery Services</h3>

                    <p className="font-roboto text-sm text-neutral-500 mt-2">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accustium doloremqlaudantium. Sed ut perspiciatis
                    </p>
                </div>
            </div>


            <div className="flex flex-col items-center gap-8 ">
                <img src={pistachioImg} alt=" " className="w-full h-auto rounded-2xl max-[1024px]:max-w-md" />

                <button className="flex items-center gap-3 border border-[#274C5B] text-[#274C5B] font-roboto font-semibold text-sm px-5 py-3 rounded-xl">
                    Explore More
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#274C5B]">
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </span>
                </button>
            </div>


            <div className="flex flex-col gap-16 max-[768px]:gap-10 max-[1024px]:items-center max-[1024px]:text-center">
                <div>
                    <img src={leaf} alt="" />

                    <h3 className="font-roboto font-bold text-base text-[#274C5B] mt-3">Agricultural Services</h3>

                    <p className="font-roboto text-sm text-neutral-500 mt-2">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accustium doloremqlaudantium. Sed ut perspiciatis
                    </p>
                </div>

                <div>
                    <img src={potato} alt="" />

                    <h3 className="font-roboto font-bold text-base text-[#274C5B] mt-3">Organic Products</h3>

                    <p className="font-roboto text-sm text-neutral-500 mt-2">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accustium doloremqlaudantium. Sed ut perspiciatis
                    </p>
                </div>

                <div>
                    <img src={beet} alt="" />

                    <h3 className="font-roboto font-bold text-base text-[#274C5B] mt-3">Fresh Vegetables</h3>

                    <p className="font-roboto text-sm text-neutral-500 mt-2">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accustium doloremqlaudantium. Sed ut perspiciatis
                    </p>
                </div>
            </div>

        </div>
    </div>
</section>

        <section className="bg-[url('assets/img/ServicePage/fresh/fresh.svg')] bg-cover bg-center bg-no-repeat py-32 ">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto flex flex-col items-center">
                    <p className="font-yellowtail font-normal text-3xl text-[#7EB693] mb-2">
                        Organic Only
                    </p>

                    <h1 className="font-roboto font-extrabold max-[768px]:text-4xl text-5xl text-[#274C5B] mb-4 max-[425px]:text-3xl">
                        Everyday Fresh & Clean
                    </h1>

                    <p className="text-[#525C60] text-base  mb-8 leading-relaxed">
                        Simply dummy text of the printing and typesetting industry. Lorem had ceased
                        to been the industry's standard dummy text ever since the
                    </p>

                    <button className="w-16 h-16 bg-[#7EB693] rounded-full flex items-center justify-center text-white hover:bg-[#6ca482]">
                        <Play className="w-6 h-6 ml-1" fill="currentColor" />
                    </button>
                </div>
            </div>
        </section>

        </>
    )
}