

export default function  Subscribe() {
    return (
        <section >
            <div className="container mx-auto px-20 py-16  max-[1030px]:px-10 max-[768px]:px-6  ">
                
                <div className="flex justify-between items-center max-[770px]:flex-col  px-15 py-30 bg-[url('assets/img/HomePage/subscribe/subscribe-bg.svg')] bg-cover bg-no-repeat">
                    <h1 className="font-extrabold font-roboto text-5xl text-white leading-15 max-[770px]:leading-10 max-[770px]:mb-8  max-w-75 max-[1030px]:text-4xl">
                        Subscribe to our Newsletter
                    </h1>    

                    <div className="flex gap-2 max-[385px]:flex-col">
                        <input
                            className="bg-white px-4 py-4 rounded-2xl max-[1030px]:px-3 max-[1030px]:py-2 "  
                            type="text" 
                            placeholder="Your Email Address" 
                        />

                        <button 
                            className="bg-[#274C5B] text-white hover:bg-white hover:text-black  border max-[1030px]:px-6 max-[1030px]:py-2 max-[1030px]:text-sm   font-roboto font-bold px-10 text-xl py-4 rounded-2xl">
                            Subscribe
                        </button>

                    </div>
                </div>

            </div>
        </section>
    );
}