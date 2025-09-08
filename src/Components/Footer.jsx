import React from "react";
import assets from "../assets/assets";
import { motion } from "motion/react";

const Footer = ({theme}) => {
  return (
    <motion.div 
     initial = {{opacity:0 , y:50}}
    whileInView={{opacity:1 , y:0}}
    transition={{duration:0.8}}
     viewport={{once:true}}
                   
    className="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-20 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 ">
      {/* footer-top  */}
      <div className="flex justify-between lg:items-center max-lg:flex-col gap-10 ">
        <motion.div
         initial = {{opacity:0 , y:-30}}
          whileInView={{opacity:1 , y:0}}
          transition={{duration:0.6,delay:0.2}}
          viewport={{once:true}}
        
        className="text-sm text-gray-700 dark:text-gray-400 space-y-5">
        <img
        src={theme === "dark" ? assets.logo_dark : assets.logo} // logo hai agency valaq 
        className="w-32 sm:w-40  "
        alt=""
      />
          <p className="max-w-md ">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aspernatur
            delectus nostrum iure.
          </p>

          <ul className="flex gap-4 ">
            <li>
              <a className="hover:text-blue-400" href="#hero">
                Home
              </a>
            </li>
            <li>
              <a className="hover:text-blue-400"   href="#services">
                Services
              </a>
            </li>
            <li>
              <a className="hover:text-blue-400" href="#our-work">
                Our Work
              </a>
            </li>
            <li>
              <a className="hover:text-blue-400" href="#contact-us">
                Contact Us
              </a>
            </li>
          </ul>
        </motion.div>

        {/* right side content  */}
        <motion.div 
         initial = {{opacity:0 , y:30}}
          whileInView={{opacity:1 , y:0}}
          transition={{duration:0.6,delay: 0.3}}
          viewport={{once:true}}
        className="text-gray-600 dark:text-gray-400">
            <h3 className="font-semibold">Subscribe to our newaletter</h3>
            <p className="text-sm mt-2 mb-6 ">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Corporis incidunt velit delectus.</p>
            {/* btn here */}
            <div className="flex gap-2 text-sm">
                <input type="email" placeholder="Enter your email" className="w-full p-3 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500" />
                <button className="bg-blue-400 text-white rounded px-6">Subscribe</button>
            </div>

        </motion.div>
      </div>
      {/* horizontal line  */}
      <hr  className="border-gray-300 dark:border-gray-600 my-8  "/>

      {/* footer bottom */}
      <motion.div
       initial = {{opacity:0 }}
      whileInView={{opacity:1 }}
      transition={{duration:0.5,delay: 0.4}}
      viewport={{once:true}}
       className="flex  justify-center pb-6 text-sm text-gray-500 sm:justify-between gap-4 flex-wrap " >
        <p className="text-sm">Copyright 2025 all rights are reserved </p>
        <div className="flex gap-4 justify-center items-center ">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.instagram_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
            

        </div>
      </motion.div>
      </motion.div>
  );
};

export default Footer;
