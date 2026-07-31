import gardener from "../../assets/img/QualityStandartPage/gardener/gardener.svg"
import dig from "../../assets/img/QualityStandartPage/store/dig.svg"
import plant from "../../assets/img/QualityStandartPage/store/plant.svg"
import Subscribe from "../sections/Subscribe" 
 

export default function QualityStandartPage(){
       
     return(
      <>
        <section className="bg-[url('assets/img/QualityStandartPage/hero/hero-bg.svg')] bg-cover bg-no-repeat ">
            <div className="container mx-auto text-center py-50">
                <h1 className="text-[#274C5B] text-7xl font-roboto font-extrabold">Quality Standard</h1>
            </div>
        </section>


        <section className="container mx-auto mt-10 ">
            <div className="px-20 max-[600px]:px-2 max-[900px]:px-10">
                <img src={gardener} alt="" />
            </div>
        </section>

        <section className="py-24 max-[770px]:py-32 bg-white font-roboto">
            <div className="container mx-auto px-4 flex flex-col items-center">
                
                {/* --- 1. Organic Store Services qismi --- */}
                <div className="text-center max-w-3xl mb-16">
                    <h2 className="font-extrabold text-4xl   text-[#274C5B] mb-4">
                        Organic Store Services
                    </h2>

                    <p className="text-[#525C60] mb-6 leading-relaxed">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking a layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.
                    </p>

                    <p className="text-[#525C60] leading-relaxed">
                        Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and auncover many web sites still in their infancy. Various versions have evolved over the years
                    </p>

                </div>

                {/* Why Organic qismi */}
                <div className="grid max-[768px]:grid-cols-1 grid-cols-2 gap-8 mb-24 max-w-6xl">
                    
                    <div className="rounded-3xl overflow-hidden  ]">
                        <img 
                            src={dig} 
                            alt="" 
                            className="w-full h-full object-cover" 
                        />
                    </div>

                 
                    <div className="bg-[#F6F8F7] p-10   rounded-3xl flex flex-col justify-center">
                        <h3 className="font-extrabold text-2xl text-[#274C5B] mb-2">
                            Why Organic
                        </h3>

                        <p className="text-[#525C60] leading-relaxed">
                            Sed ut perspiciatis unde omnis iste natus error sit voluptat. page editors now use Lorem Ipsum as their default model text, and auncover.
                        </p>
                    </div>

                    {/* Produce qismi  */}
                    <div className="bg-[#F6F8F7] p-10 md:p-12 rounded-3xl flex flex-col justify-center">
                        <h3 className="font-extrabold text-2xl text-[#274C5B] mb-2">
                            Speciality Produce
                        </h3>
                        <p className="text-[#525C60] leading-relaxed">
                            Sed ut perspiciatis unde omnis iste natus error sit voluptat. page editors now use Lorem Ipsum as their default model text, and auncover.
                        </p>
                    </div>

                   
                    <div className="rounded-3xl overflow-hidden  ">
                        <img 
                            src={plant} 
                            alt="" 
                            className="w-full h-full object-cover" 
                        />
                    </div>
                </div>

                {/* --- 2. We farm your land qismi --- */}
                <div className="text-center max-w-3xl mb-12 mt-16">
                    <h2 className="font-extrabold max-[768px]:text-4xl text-5xl text-[#274C5B] mb-4">
                        We farm your land
                    </h2>

                    <p className="text-[#525C60] leading-relaxed">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking a layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.
                    </p>
                </div>

                {/* Pastdagi nishonlar qatori */}
                <div className="flex max-[640px]:flex-col flex-row gap-6 w-full justify-center max-w-4xl">
                 {/* support */}
                    <div className="flex items-center gap-4 bg-[#F6F8F7] px-8 py-5 rounded-full w-full   ">
                        <div className="w-12 h-12 bg-[#A9C7A9] rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg">01</span>
                        </div>

                        <span className="font-extrabold text-xl text-[#274C5B]">Best quality support</span>
                    </div>

                   {/* money back */}
                    <div className="flex items-center gap-4 bg-[#F6F8F7] px-8 py-5 rounded-full w-full  ">
                        <div className="w-12 h-12 bg-[#A9C7A9] rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg">02</span>
                        </div>

                        <span className="font-extrabold text-xl text-[#274C5B]">Money back guarantee</span>
                    </div>
                </div>
            </div>
        </section>

        <Subscribe></Subscribe>
      </>
     )
}