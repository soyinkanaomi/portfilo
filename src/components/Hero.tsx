// src/components/Hero.tsx
import React from "react";

interface HeroProps {
  name: string;
  title: string;
  description: string;
  image: string | { default: string };
}

const Hero: React.FC<HeroProps> = ({ name, title, description, image }) => {
  return (
    // <section
    //   id="home"
    //   className="flex flex-col md:flex-row items-center justify-center text-center md:text-left  bg-white p-[30px]"
    // >
    <section
      id="home"
      className="flex flex-col md:flex-row items-center justify-center text-center md:text-left bg-white px-6 md:px-12 py-12 md:py-16"
    >
      {/* Left Side: Text */}
      <div className="md:w-1/2 space-y-6  p-[15px]">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          👋 Hi, I’m <span className="text-blue-600 ">{name}</span>
        </h1>
        <h2 className="text-2xl font-semibold text-gray-600">{title}</h2>
        <p className="text-gray-500 leading-relaxed">{description}</p>

        {/* <a
          href="#"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Download CV
        </a> */}
      </div>

      {/* Right Side: Image */}
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center p-[15px] ">
        <div className="relative w-72 h-72 rounded-full p-[15px] pr-[24px] bg-gradient-to-tr from-blue-800 to-blue-300 overflow-hidden shadow-lg animate-bounce-slow">
          <img
            src={typeof image === "string" ? image : image.default}
            alt="Naomi"
            className="w-80 h-64 object-cover rounded-[60%_40%_40%_60%/60%_30%_70%_40%] shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
