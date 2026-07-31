

export default function Offer() {  
    return (
        <section className="mt-30 px-5">
            <div className=" container mx-auto grid grid-cols-2 gap-5 max-[1024px]:grid-cols-1  ">
                 <div className="bg-[url('assets/img/HomePage/Offer/offer.svg')] px-10 py-35 bg-cover bg-no-repeat">
                    <h4 className="text-white font-yellowtail font-normal text-4xl">Natural!!</h4>

                    <h1 className="text-white max-w-60 font-roboto font-extrabold text-4xl ">Get Garden Fresh Fruits</h1>
                </div>

                <div className="bg-[url('assets/img/HomePage/Offer/Natural.png')] px-10 py-35 bg-cover bg-no-repeat">
                    <h4 className="text-[#7EB693] font-yellowtail font-normal text-4xl">Offer!!</h4>

                    <h1 className="text-[#274C5B] max-w-52 font-roboto font-extrabold text-4xl ">Get 10% off on Vegetables</h1>
                </div>

            </div>
        </section>
    )
}
