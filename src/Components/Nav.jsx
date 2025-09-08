import React, { useState } from "react";
import assets from "../assets/assets";
import ToggleBtn from "./ToggleBtn";
import { motion } from "motion/react"

const Nav = ({ theme, setTheme }) => {
  //side bar ke liye usestaee bna rkhi hai
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    // logo-here
    <motion.div
    initial={{opacity:0,y:-50}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.6 , ease:'easeInOut'}}
     className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40  py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900  ">
      <img
        src={theme === "dark" ? assets.logo_dark : assets.logo} // logo hai agency valaq 
        className="w-32 sm:w-40 " 
        alt=""
      />

      {/* links - here */}
      <div
        className={` text-gray-800 dark:text-white sm:text-sm ${
          !sidebarOpen
            ? "max-sm:w-0 overflow-hidden"
            : "max-sm:w-50 max-sm:pl-10 " // ye chlegei jb side baar khulega to bro
        } max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-blue-900  max-sm:text-white max-sm:font-bold max-sm:text-md max-sm:pt-20 flex sm:items-center gap-5 transition-all `}
      >
        {/* cross icon */}
        <img
          src={assets.close_icon}
          alt=""
          className="w-5 absolute right-4 top-4 sm:hidden "
          onClick={() => setSidebarOpen(false)}
        />

        <a
          onClick={() => setSidebarOpen(false)}
          href="#"
          className="border-2 border-transparent sm:hover:border-b-black dark:sm:hover:border-b-white"
        >
          Home
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#services"
          className="border-2 border-transparent sm:hover:border-b-black dark:sm:hover:border-b-white"
        >
          Services
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#our-work"
          className="border-2 border-transparent sm:hover:border-b-black dark:sm:hover:border-b-white"
        >
          Our Work
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#contact-us"
          className="border-2 border-transparent sm:hover:border-b-black dark:sm:hover:border-b-white"
        >
          Contact Us
        </a>
      </div>

      {/* btn and toggle  */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* toggle btn here */}
        <ToggleBtn  theme={theme} setTheme={setTheme} />


        {/* hamburger  */}
        <img
          src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon}
          alt=""
          onClick={() => setSidebarOpen(true)}
          className="w-8 sm:hidden"
        />


        <a
          href="#contact-us"
          className="text-sm max-sm:hidden flex items-center gap-2 bg-blue-400  px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all text-white"
        >
          Connect &rarr;
        </a>
      </div>
    </motion.div>
  );
};

export default Nav;


// mobile pr  w-32 kaise mtlb w ka mtlb to normal w hota hai na agr phone ki width likhi hi hai to hum sm: ese krke likhenge na or dekhstop to bdi screen hoti hai to humne usme sm: krke ku likha bta jra ["Responsive width → mobile pe w-32, larger screens pe w-40."]

//  fr vhi baat [Mobile me cross icon dikhata hai sidebar band karne ke liye onClick → sidebarOpen ko false set karega.] iska kya mtb smhu me sm:hidde aree sm mtlb small hi to ki small pr hidden thodi krna hai dikahna hai sm mtlb mobile ki screen hi to smjhata ku nhi h shi se ?

// mx-sm : sbse chhoti screen sm : dekhstop screen ?? or kya kya properties hoti h 

