import React from 'react'
import Slider from 'react-slick';
import Img1 from "../../assets/User/user1.jpg";
import Img2 from "../../assets/User/user2.jpg";
import Img3 from "../../assets/User/user3.jpg";
import Img4 from "../../assets/User/user4.jpg";
import Img5 from "../../assets/User/user5.jpg";
import Img6 from "../../assets/User/user6.jpg";
import Img7 from "../../assets/User/user7.jpg";
const TestimonialData = [
    {
        id:1,
        name:"Victor",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit, Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img:Img1,
    },
      {
        id:2,
        name:"Victor",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit, Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img:Img2,
    }
    ,
      {
        id:3,
        name:"Victor",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit, Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img:Img3,
    },
      {
        id:4,
        name:"Victor",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit, Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img:Img4,
    },
      {
        id:5,
        name:"Victor",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit, Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img:Img5,
    },
      {
        id:6,
        name:"Victor",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit, Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img:Img6,
    },
      {
        id:7,
        name:"Victor",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit, Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img:Img7,
    }
]
const Test = () =>{
    var settings = {
        dots: true,
        arrows:false,
        infinite:true,
        speed:500,
        slidesToShow:3,
        slidesToScroll:1,
        autoplay:true,
        autoplaySpeed:2000,
        cssEase:"linear",
        pauseOnHover:false,
        pauseOnFocus:false,
        focusOnSelect: false,
        responsive:[
         
          {
            breakpoint:1024,
            settings:{
              slidesToShow:2,
              slidesToScroll:1,
              initialSlide:2,
            },
          },
          {
            breakpoint:640,
            settings:{
              slidesToShow:1,
              slidesToScroll:1,
            },
          },
        ],
    }
  return (
    <div className="py-10 mb-10 overflow-hidden">
        <div className='container mx-auto px-4'>
           {/* header section */}
           <div className="text-center mb-10 max-w-[600px] mx-auto">
            <p data-aos="fade-up" className="text-sm  text-yellow-600">What our customers are saying</p>
            <h1 data-aos = "fade-up" className="text-3xl font-bold ">Testimonial</h1>
            <p  data-aos ="fade-up" className="text-xs text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae reiciendis voluptate quidem?</p>
        </div>
        {/* Testimonial cards */}
        <div className='zoom-in'>
            <Slider {...settings}>
                {TestimonialData.map((data) => (

                <div className='my-6'>
                  <div key={data.id} className='flex flex-col gap-4 shadow-lg
                  py-8 px-6 mx-4 rounded-xl dark:bg-gray-800 bg-primary/10 relative'>

                    <div className='mb-4'>
                      <img src={data.img} alt=""  className='rounded-full w-20 h-20'/>

                    </div>

                    <div className='flex flex-col items-center gap-4'>
                      <div className='space-y-3'>
                         <p className='text-xs text-gray-500'>{data.text}</p>
                         <h1 className='text-xl font-bold text-black/80 dark:text-light'>{data.name}
                         </h1>
                       </div>
                     </div>
                     <p className='text-black/20 text-9xl font-serif absolute top-0 right-0'>,,</p>
                  </div>
                  </div>
                ))

                }

            </Slider>

        </div>
        </div>
    </div>
  )
}

export default Test