import footerLogo from "../assets/img/HomePage/navbar/organick-logo.svg"
import instaIcon from "../assets/img/HomePage/footer/insta-icon.png"
import facebookIcon from "../assets/img/HomePage/footer/facebook-icon.png" 
import twitterIcon from "../assets/img/HomePage/footer/twitter-icon.png" 
import pinterestIcon from "../assets/img/HomePage/footer/pinterest-icon.png" 


export default function Footer() {  
    return (
        <footer className="px-4 container mx-auto py-10 max-[500px]:px-0 max-[500px]:py-0   ">
        <div className="grid grid-cols-3 mx-auto max-[1024px]:grid-cols-2  max-[770px]:grid-cols-1"> 

            <div className="  grid grid-cols-2 gap-10 max-[770px]:grid-cols-1 max-[770px]:text-center  max-[770px]:border-b max-[770px]:border-b-[#D4D4D4] ">
                <div className="  max-[500px]:px-20  ">
                <h1 className="font-roboto font-bold text-3xl text-[#274C5B] mb-5">Contact Us</h1>

                <h4 className="font-roboto  font-bold text-lg text-[#525C60]">Email</h4>
                <p className="font-roboto  font-normal  text-lg text-neutral-600 mb-4">needhelp@Organia.com</p>

                <h4 className="font-roboto  font-bold text-lg text-[#525C60]">Phone</h4>
                <p className="font-roboto  font-normal  text-lg text-neutral-600 mb-4">666 888 888</p>

                
                <h4 className="font-roboto  font-bold text-lg text-[#525C60]">Address</h4>
                <p className="font-roboto  font-normal  text-lg text-neutral-600">88 road, borklyn street, USA</p>
                </div>
                
                <div className="border-l border-l-[#D4D4D4] max-[770px]:border-l-white ">
                </div>
            </div>


            <div className="flex flex-col items-center text-center    max-[770px]:mt-10">
                <h1 className="font-roboto font-bold text-4xl text-[#274C5B] flex items-center gap-2 text-center mb-5">
                    <img src={footerLogo} alt="" />
                    Organick
                </h1>
                
                <p className="font-roboto font-normal max-w-110 text-lg text-[#525C60] mb-6">Simply dummy text of the printing and typesetting industry.
                Lorem Ipsum simply dummy text of the printing </p>

                <div className="flex gap-5 items-center mt-10">
                    <img src={instaIcon}      
                        className="w-10 h-10 border border-white px-2 py-2 bg-neutral-200 rounded-full hover:border-black hover:bg-white hover:scale-110 transition-all duration-300 ease-in-out  " 
                    />

                    <img src={facebookIcon}   
                        className="w-10 h-10 border border-white px-2 py-2 bg-neutral-200 rounded-full hover:border-black hover:bg-white hover:scale-110 transition-all duration-300 ease-in-out  " 
                    />

                    <img src={twitterIcon}    
                        className="w-10 h-10 border border-white px-2 py-2 bg-neutral-200 rounded-full hover:border-black hover:bg-white hover:scale-110 transition-all duration-300 ease-in-out  " 
                    />

                    <img src={pinterestIcon}  
                        className="w-10 h-10 border border-white px-2 py-2 bg-neutral-200 rounded-full hover:border-black hover:bg-white hover:scale-110 transition-all duration-300 ease-in-out  " 
                    />

                </div>
                 
            </div>


            <div className="grid grid-cols-2 gap-10 max-[1024px]:mt-10 max-[770px]:grid-cols-1  max-[770px]:text-center      max-[770px]:border-t max-[770px]:border-t-[#D4D4D4]">
                <div className="border-r border-r-[#D4D4D4]  max-[770px]:border-r-white">
                </div>

                <div className="max-[500px]:px-20">
                <h1 className="font-roboto font-bold text-3xl text-[#274C5B] mb-5">Utility Pages</h1>

                <p className="font-roboto font-normal text-lg text-neutral-600 mb-3">Style Guide</p>
                <p className="font-roboto font-normal text-lg text-neutral-600 mb-3">404 Not Found</p>
                <p className="font-roboto font-normal text-lg text-neutral-600 mb-3">Password Protected</p>
                <p className="font-roboto font-normal text-lg text-neutral-600 mb-3">Licences</p>
                <p className="font-roboto font-normal text-lg text-neutral-600">Changelog</p>
                </div>
            </div>

        </div>
        </footer>
    );
}