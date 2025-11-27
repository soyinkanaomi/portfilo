
import React from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiHtml5,
  SiCss3,
  SiFigma,
} from "react-icons/si";

const skills = [
  {
    name: "React",
    level: 70,
    icon: <SiReact className="text-blue-500 text-3xl" />,
  },
  {
    name: "TypeScript",
    level: 69,
    icon: <SiTypescript className="text-blue-600 text-3xl" />,
  },
  {
    name: "Tailwind CSS",
    level: 75,
    icon: <SiTailwindcss className="text-cyan-500 text-3xl" />,
  },
  {
    name: "JavaScript",
    level: 75,
    icon: <SiJavascript className="text-yellow-400 text-3xl" />,
  },
  {
    name: "Node.js",
    level: 75,
    icon: <SiNodedotjs className="text-green-500 text-3xl" />,
  },
  {
    name: "MongoDB",
    level: 76,
    icon: <SiMongodb className="text-green-600 text-3xl" />,
  },

  {
    name: "Html",
    level: 88,
    // 2. Corrected icon for Html
    icon: <SiHtml5 className="text-orange-600 text-3xl" />,
  },

  {
    name: "Css",
    level: 88,
    // 2. Corrected icon for Css
    icon: <SiCss3 className="text-blue-600 text-3xl" />,
  },
  {
    name: "Figma (Product Design)",
    level: 80, // High level, but not a programming language
    icon: <SiFigma className="text-purple-500 text-3xl" />, // ⬅️ New Icon
  },
];

const Skills: React.FC = () => {
  return (
    // <section id="skills" className="bg-white p-[30px] md:py-20">
    <section
      id="skills"
      className="bg-white py-12 md:py-16
"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <h2 className="text-3xl font-bold mb-6 text-black text-center">
          My Skills
        </h2>

        {/* Skills Grid */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 p-[15px]"> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-9">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-lg transition duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  {skill.icon}
                  <h3 className="text-xl font-semibold text-gray-800">
                    {skill.name}
                  </h3>
                </div>
                <p className="text-sm font-medium text-gray-500">
                  {skill.level}%
                </p>
              </div>

              {/* Animated progress bar */}
              <div className="w-full bg-gray-300 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                  className="bg-gradient-to-r from-blue-500 to-blue-700 h-3 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Animated Download CV button */}
        <div className="text-center">
          <motion.a
            href="/My_Professional_CV.pdf"
            download="My_Professional_CV.pdf" // ⬅️ Add an explicit filename
            // download
            whileHover={{
              scale: 1.08,
              boxShadow: "0px 0px 12px rgba(37, 99, 235, 0.6)",
            }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
          >
            📄 Download CV
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Skills;