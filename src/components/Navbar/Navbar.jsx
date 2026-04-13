import React from "react";
import { IoMdSearch } from "react-icons/io";
import shopsy from "../../assets/shopsy21.png";
import { FaCartShopping } from "react-icons/fa6";
import { FaCaretDown } from "react-icons/fa6";
import DarkMode from './DarMode';
import { Dropdown } from "bootstrap";
const Menu = [
  {
    id:1,
    name:"Home",
    link:"/#"
  },{
    id:2,
    name:"Top Rated",
    link:"/#services"
  },{
    id:3,
    name:"kids Wear",
    link:"/#"
  },
  {
    id:4,
    name:"Electronics",
  }
]
const DropdownLinks = [
  {
   id:1, 
   name:"Trending Products",
   link:"/#",

},{
  id:2,
  name:"Best Selling",
  link:"/#",

},{
  id:3,
  name:"Top Rated",
  link:"/#"
}
];
const Navbar = ({handleOrderPopup}) => {
  return (
    <div className="shadow-md bg-white dark:bg-gray-400 dark:text-white duration-200 sticky top-0 z-50">
      
      {/* Upper Navbar */}
      <div className="bg-yellow-500 dark:bg-gray-400 duration-200 py-3">
        <div className="container flex flex-wrap justify-between items-center gap-4">

          {/* Logo */}
          <div>
            <a href="#">
              <img
                src={shopsy}
                alt="logo"
                className="w-11 h-11"
              />
            </a>
          </div>

          {/* Search Bar */}
          <div className="flex  items-center justify-between gap-4 ">
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="Search"
                className="w-full sm:w-[200px] group-hover:sm:w-[300px]
                px-5 py-1 transition-all duration-300 rounded-full border
                border-gray-300 dark:border-gray-800 dark:bg-gray-500 dark:text-black focus:outline-none focus:border-yellow-500
                "
              />
              <IoMdSearch
                className="text-gray-500 group-hover:text-primary absolute
                top-1/2 -translate-y-1/2 right-3"
              />
            </div>
          </div>

          {/* Order Button */}
          <button onClick={handleOrderPopup} className="bg-gradient-to-r from-primary to-secondary transition-all
            duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
          >
            <span className="group-hover:block transition-all duration-200" onClick={handleOrderPopup}>
              Order
            </span>
            <FaCartShopping
              className="text-xl text-white drop-shadow-sm cursor-pointer"
            />
          </button>
          {/* DarkMode Switch */}
          <div>
            <DarkMode />
          </div>

        </div>
      </div>

      {/* Lower Navbar (empty for now) */}
      <div className="flex justify-center dark:bg-gray-800 dark:text-white">
       <ul className="sm:flex hidden items-center gap-4">

        {
          Menu.map((data)=>(
            <li key={data.id}>
              <a href= {data.link}
              className="inline-block px-4 hover:text-primary duration-200">{data.name}
              
              </a>
              
           </li>

          ))
        }
        {
          /*Simple Dropdown and Links */
        }
        <li className="group relative cursor-pointer">
          <a href="#" className="flex items-center gap-[2px] py-2" >
            Trending Products
              <span>
                <FaCaretDown className="transition-all duration-200 group-hover:rotate-180"/> 
              </span>
          </a>
       
       <div className="absolute z-[9999] hidden group-hover:block 
       w-[150px] rounded-md  bg-white p-2 text-black">
        <ul>
          {DropdownLinks.map((data)=>(
            <li key={data.id} className="inline-block w-full rounded-md p-2 hover:bg-primary/20 shadow-md">
              <a href={data.link}>
                {data.name}

              </a>

            </li>
          ))}
        </ul>
       </div>
       
       
        </li>
        </ul>


      </div>
    </div>
  );
};

export default Navbar;