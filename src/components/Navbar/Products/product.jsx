import React from 'react';
import Img1 from "../../../assets/Women/ethnic1.jpg";
import Img2 from "../../../assets/Women/western1.jpg";
import Img3 from "../../../assets/Women/goggles1.jpg";
import Img4 from "../../../assets/Women/womentshirt1.jpg";
import Img5 from "../../../assets/Women/boystshirt1.jpg";
import {FaStar} from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";




const ProductsData = [

    {
        id:1,
        img:Img1,
        title:"Women Ethnic",
        rating:5.0,
        color:"white",
        aosDelay:"0",


    },
    {
        id:2,
        img:Img2,
        title:"Women Western",
        rating:4.5,
        color:"Red",
        aosDelay:"200",


    },{
        id:3,
        img:Img3,
        title:"Goggles",
        rating:4.7,
        color:"brown",
        aosDelay:"400",


    },
    {
        id:4,
        img:Img4,
        title:"Printed T-Shirt",
        rating:4.4,
        color:"Yellow",
        aosDelay:"600",


    },
    {
        id:5,
        img:Img5,
        title:"Fashion T-Shirt",
        rating:4.5,
        color:"Pink",
        aosDelay:"800",


    }

];
function product() {
  return (
    <div className="mt-14 mb-12 ">
        <div className='container'>

        {/*Header section*/}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
            <p data-aos="fade-up" className="text-sm  text-yellow-600">Top Selling Products for you</p>
            <h1 data-aos = "fade-up" className="text-3xl font-bold ">Products</h1>
            <p  data-aos ="fade-up" className="text-xs text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae reiciendis voluptate quidem?</p>
        </div>
        {/* Body Section*/}
        <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 
            md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
            {/*Card Section */}
            {
               ProductsData.map((data)=>(
                <div  data-aos = "fade-up" data-aos-delay={data.aosDelay}  key={data.id} className='space-y-3'>
                <img src={data.img} alt="" className="h-[220px] w-150px object-cover rounded-md"/> 
                <div>
                <h3 className="font-semibold">{data.title}</h3>
                <p className='text-sm text-gray-600 '>
                    {data.color} </p>
                    <div className='flex items-center gap-1 '>
                        <FaStar className='text-yellow-500 ' />
                        <span>{data.rating}</span>
                    </div>
                </div>
                </div>
               )) 
            }
                </div>
            <div className='flex justify-center w-full'>
                {/*View All Products Button */}
                <button className='text-center m-10 cursor-pointer  bg-yellow-400 dark:bg-slate-300  text-white py-2 px-5 rounded-md'>view products</button>
            </div>
           

        </div>
    </div>
 </div>
  )
}

export default product;