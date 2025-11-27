

import React from "react";

const About: React.FC = () => {
  return (
    // <section id="about" className="bg-gray-100 py-10">
    <section id="about" className="bg-gray-100 py-12 md:py-16 px-6">
      <div className="max-w-3xl mx-auto text-center px-6">
        <h2 className="text-3xl font-bold mb-6 text-black">About Me</h2>
        <p className="text-gray-700 text-lg leading-relaxed tracking-wide text-[17px]">
          I am a Full-Stack developer with experience in the MERN stack
          (MongoDB, Express, React, Node.js). While proficient in frontend tools
          like React and TypeScript, my current focus is on building efficient,
          scalable backend systems. My background in Product Design (Figma)
          allows me to approach development with a user-centric perspective,
          focusing on data structure and API design that drives excellent user
          experiences.
        </p>
      </div>
    </section>
  );
};

export default About;

