import React, { useRef, useState } from "react";
import { motion } from "motion/react";

const ServiceCard = ({ service, index }) => {
  const [positon, setPosition] = useState({ x: 0, y: 0 });
  const[visible,setVisible] = useState(false);

  const divRef = useRef(null)

  const handleMouse = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({x: e.clientX - bounds.left , y: e.clientY - bounds.top })
  }

  return (
    <motion.div
    initial = {{opacity:0 , y:30}}
    whileInView={{opacity:1 , y:0}}
    transition={{duration:0.5 , delay:index * 0.2}}
     className="relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 data:border-gray-700 shadow-2xl shadow-gray-100 dark:shadow-white/10" onMouseEnter={()=> setVisible(true)} onMouseLeave={() => setVisible(false)} ref={divRef} onMouseMove={handleMouse}    >
      <div
        className={`pointer-events-none blur-2xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 w-[300px] h-[300px] absolute z-0 transition-opacity duration-500 mix-blend-lighten ${visible ? 'opacity-70' : 'opacity-0'}`}
        style={{ top: positon.y - 150, left: positon.x - 150 }}
      />

     {/* left side content */}
      <div className="flex items-center gap-10 p-8 hover:p-7.5 hover:m-0.5 transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative ">
        <div className="bg-gray-100 dark:bg-gray-100 rounded-full">
          <img
            src={service.icon}
            alt=""
            className="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2 "
          />
        </div>

        {/* ryt side content */}
        <div className="flex-1 ">
          <h3 className="font-bold">{service.title}</h3>
          <p className="text-sm mt-2">{service.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;

// [👉 visible batata hai ki gradient circle dikhega ya nhi.] kha hai circle smjhi nhi  me 
//[divRef card div ka reference hai (jisme mouse move track hoga).] is line ko hi nhi smjhi me

// handle mouse vala fun smjhaa 
// on mouse enter or leave  , onMouseMove ek bulit in fun hai react me ?

// ye bhi nhi smjh me 

