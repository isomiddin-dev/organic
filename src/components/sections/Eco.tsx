import ecoImg from "../../assets/img/HomePage/eco/field.svg"

export default function Eco() {
    return (
        <section className="grid grid-cols-2 max-[700px]:grid-cols-1">

            <img src={ecoImg} alt="Organic Farm" className="w-full h-full object-cover max-[700px]:hidden" />

            <div className="bg-white px-16 py-24 flex flex-col justify-center">
                <p className="font-yellowtail font-normal text-3xl text-[#7EB693]">Eco Friendly</p>

                <h1 className="font-roboto font-extrabold text-4xl text-[#274C5B] mt-2 max-[410px]:text-3xl">
                    Econis is a Friendly Organic Store
                </h1>

                <div className="mt-10">
                    <h3 className="font-roboto font-bold text-lg text-[#274C5B]">Start with Our Company First</h3>
                    <p className="font-roboto text-sm text-neutral-500 mt-2 max-w-md">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis.
                    </p>
                </div>

                <div className="mt-8">
                    <h3 className="font-roboto font-bold text-lg text-[#274C5B]">Learn How to Grow Yourself</h3>
                    <p className="font-roboto text-sm text-neutral-500 mt-2 max-w-md">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis.
                    </p>
                </div>

                <div className="mt-8">
                    <h3 className="font-roboto font-bold text-lg text-[#274C5B]">Farming Strategies of Today</h3>
                    <p className="font-roboto text-sm text-neutral-500 mt-2 max-w-md">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis.
                    </p>
                </div>
            </div>

        </section>
    )
}