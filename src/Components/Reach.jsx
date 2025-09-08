import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";
import { motion } from "motion/react";

const Reach = () => {

     const onSubmit = async (event) => {
    event.preventDefault();
    // setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "56e63abe-7aa7-45fc-861a-8481916b0722");


    try{

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });
    
        const data = await response.json();
        console.log("Web3Forms Response:", data);  
    
        if (data.success) {
          toast.success("Form Submitted Successfully");
          event.target.reset();
        } else {
         toast.error(data.message)
        }
    }catch (error) {
        toast.error(error.message)
        
    }

  };
  return (
    <motion.div
     initial="hidden"
     whileInView="visible"
    viewport={{once:true}}
    transition={{staggerChildren : 0.2}}
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4  sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white    "
    >
      <Title
        title="Reach out to us "
        desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum neque."
      />

      {/* form here */}
      <motion.form
       initial = {{opacity:0 , y:20}}
      whileInView={{opacity:1 , y:0}}
        transition={{duration:0.5,delay: 0.4}}
        viewport={{once:true}}
        onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full    ">
        <div>
          <p className="mb-2 text-sm font-medium">Your name</p>
          {/* name  */}

          <div className="flex pl-3 rounded-lg border border-gray-200 dark:border-gray-600">
            <img src={assets.person_icon} alt="" className="" />
            <input
              name="name"
              type="text"
              placeholder="Enter Your name"
              className="w-full p-3 text-sm outline-none "
              required
            />
          </div>
        </div>

        <div>
          {/* email  */}
          <p className="mb-2 text-sm font-medium">Email id</p>

          <div className="flex pl-3 rounded-lg border border-gray-200 dark:border-gray-600 ">
            <img src={assets.email_icon} alt="" className="" />
            <input
            name="email"
              type="email"
              placeholder="Enter Your email"
              className="w-full p-3 text-sm outline-none "
              required
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea
          name="message"
            rows={8}
            placeholder="Enter your message"
            className="w-full 
            p-3 text-sm outline-none rounded-lg border border-b-gray-300 dark:border-b-gray-600"
            required
          />
        </div>


        <button
          type="submit"
          className="w-max text-sm max-sm:hidden  items-center gap-2 bg-blue-400  px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all text-white "
        >
          Submit &rarr;
        </button>
      </motion.form>
    </motion.div>
  );
};

export default Reach;
