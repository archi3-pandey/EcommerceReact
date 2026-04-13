import React from 'react'
import LightPng from '../../assets/lbg.png'
import Darkpng from '../../assets/dbg.png';

function DarMode() {
  const [theme, setheme] = React.useState(
    localStorage.getItem("theme") || "light"
  );

  React.useEffect(() => {
    const element = document.documentElement;

    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  return (
    <div className="relative">

      {/* Light Icon */}
      <img
        src={LightPng}
        alt=""
        className={`w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 
          absolute right-0 z-10 ${
          theme=="dark"?"opacity-0":"opacity-100"}`}
        onClick={() =>
          setheme(prev => (prev === "light" ? "dark" : "light"))
        }
      />

      {/* Dark Icon */}
      <img
        src={Darkpng}
        alt=""
        className={`w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0)]
        transition-all duration-300
        ${theme === "dark" ? "opacity-100" : "opacity-0"}`}
        onClick={() =>
          setheme(prev => (prev === "light" ? "dark" : "light"))
        }
      />

    </div>
  );
}

export default DarMode;