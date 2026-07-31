import AboutUs from "../sections/AboutUs";
import Categories from "../sections/Categories";
import Eco from "../sections/Eco";
import Food from "../sections/Food";
import Hero from "../sections/Hero";
import News from "../sections/News";
import Offer from "../sections/Offer";
import Subscribe from "../sections/Subscribe";
import Testimonial from "../sections/Testimonial";
import Vegetable from "../sections/Vegetable";


export default function Main(){
    return(
        <>
            <Hero></Hero>
            <Offer></Offer>
            <AboutUs></AboutUs>
            <Categories></Categories>
            <Testimonial></Testimonial>
            <Vegetable></Vegetable>
            <Eco></Eco>
            <Food></Food>
            <News></News>
            <Subscribe></Subscribe>
        </>
        
    )
}