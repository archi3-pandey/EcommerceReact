import React from 'react'
import Img1 from "../../../assets/shirt/shirt11.png";
import Img2 from "../../../assets/shirt/shirt.png";
import Img3 from "../../../assets/shirt/shirt33.png";
import {FaStar} from "react-icons/fa";
function TopProducts({handleOrderPopup}) {
  const ProductsData =[
     {
        id:1,
        img:Img1,
        title:"Stylish Shirt",
        rating:5.0,
        color:"white",
        aosDelay:"0",
       description:"The Best Desired Stocks is here you are not need to go anyother websites",



    },
    {
        id:2,
        img:Img2,
        title:"Classical Cool",
        rating:4.5,
        color:"Red",
        aosDelay:"200",
        description:"The Best Desired Stocks is here you are not need to go anyother websites",


    },{
        id:3,
        img:Img3,
        title:"Hoodies",
        rating:4.7,
        color:"brown",
        aosDelay:"400",
        description:"The Best Desired Stocks is here you are not need to go anyother websites",







    },


  ]
  return (
    <div>
        <div className='container'>
            {/* Header Section */}
            <div className="text-left mb-24">
            <p data-aos="fade-up" className="text-sm  text-yellow-600">Top Rated Products For You</p>
            <h1 data-aos = "fade-up"  className="text-3xl font-bold " > Best Products</h1>
            <p  data-aos ="fade-up"  className="text-xs text-gray-600">Lorem ipsum
               dolor sit amet consectetur adipisicing elit.
               </p>
        </div>
             {/* Body Section */}
             <div className="grid grid-cols-1 sm:grid-cols-2
             md:grid-cols-3 gap-20 md:gap-5 place-items-center"
             >
              {
                ProductsData.map((data)=>(
                  <div  key={data.id} data-aos="zoom-in" className=" rounded-2xl bg-white dark:bg-gray-800
                  hover:bg-black/80 dark:hover:bg-primary hover:text-white
                  relative shadow-xl duration-high group max-w-[300px]">
                    {/*Image section*/}
                   <div className='h-[200px] flex justify-center items-center'>
                    <img src={data.img} alt="" className="max-w-[140px] block mx-auto
                    transform -translate-y-10 group-hover:scale-105 duration-300
                    drop-shadow-md"  />
                   </div>
                   {/*details section*/}

                    <div className="p-4 text-center">
                      {/*Star Rating */}
                       
                       <div className='w-full flex items-center 
                       justify-center gap-1'>

                        <FaStar className="text-yellow-500"/>
                        <FaStar className="text-yellow-500"/>
                        <FaStar className="text-yellow-500"/>
                        <FaStar className="text-yellow-500"/>
                        <FaStar className="text-yellow-500"/>
                          
                       </div>
                       <h1 className="text-xl font-bold">{data.title}</h1>
                       <p className="text-gray-500 group-hover:text-white
                       duration-300 text-sm line-clamp-2">{data.description}</p>
                       <button 
                       className="bg-yellow-600 hover:scale-105 duration-300 text-white py-1 px-4
                       rounded-full mt-4 group-hover:bg-white group-hover:text-primary" 
                       onClick={handleOrderPopup}
                       >Order Now</button>
                     </div>
                    
                  </div>




                ))
              }

             </div>
        </div>
    </div>


  )
}

export default TopProducts