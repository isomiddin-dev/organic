

export default function  Food() {  
    return (
        <section className="bg-green-50 mt-20 py-20 ">
         <div className="grid grid-cols-3 container mx-auto text-center px-4 py-4 gap-4 max-[1024px]:grid-cols-2 max-[660px]:grid-cols-1 ">

            <div className="bg-[url('assets/img/HomePage/food/juice.svg')] py-40 bg-no-repeat bg-cover overflow-hidden">
                <button 
                    className="font-roboto font-medium text-2xl text-[#274C5B] bg-white rounded-xl px-13 py-6">
                Organic Juice
                </button>
            </div>

            <div className="bg-[url('assets/img/HomePage/food/food.svg')] py-40 bg-no-repeat bg-cover overflow-hidden">
                <button 
                    className="font-roboto font-medium text-2xl text-[#274C5B] bg-white rounded-xl px-13 py-6">
                Organic Food
                </button>
            </div>

            <div className="bg-[url('assets/img/HomePage/food/cookies.svg')] py-40 bg-no-repeat bg-cover overflow-hidden">
                <button 
                    className="font-roboto font-medium text-2xl text-[#274C5B] bg-white rounded-xl px-13 py-6">
                Nuts Cookis
                </button>
            </div>
         </div>
        </section>
    )
}
