import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Navbar/Hero/Hero.jsx';
import Product from './components/Navbar/Products/product.jsx';
import TopProducts from './components/Navbar/TopProducts/TopProducts.jsx';
import AOS from "aos";
import "aos/dist/aos.css";
import Banner from "./components/Navbar/Banner.jsx";
import Poster from "./components/Navbar/Poster/Poster.jsx";
import Popup from './components/Popup/Popup.jsx';
import React from "react";
import Test from "./components/Test/Test.jsx";
import Footer from "./components/footer/Footer.jsx";
import { useState } from 'react';
function App() {
  const[orderPopup , setOrderPopup] = React.useState(false);
  const handleOrderPopup = () =>{
    console.log("Hekiii");
    setOrderPopup(true);
  }
  
  React.useEffect(()=>{
    AOS.init({
      offset:100,
      duration:800,
      easing:"ease-in-sine",
      delay:100,
    })
  
  AOS.refresh();
},[]);
  return (
    <div className='bg-white dark:bg-gray-900 dark:text-white duration-200'>
    <Navbar handleOrderPopup={handleOrderPopup}/>
    <Hero handleOrderPopup={handleOrderPopup} />
    <Product/>
    <TopProducts handleOrderPopup={handleOrderPopup} />
    <Banner/>
    <Poster/>
    <Product/>
    <Test />
    <Footer/>
    <Popup orderPopup ={orderPopup} setOrderPopup ={setOrderPopup} />
    </div>
  )
}

export default App