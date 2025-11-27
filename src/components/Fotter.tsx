// import React, { useState, useEffect } from "react";
// import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

// const Footer: React.FC = () => {
//   const [showButton, setShowButton] = useState(false);

//   // Track scroll position
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 300) {
//         setShowButton(true);
//       } else {
//         setShowButton(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Smooth scroll back to top
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="bg-white border-t border-gray-200 py-8 mt-0 text-center relative">
//       {/* Social Icons */}
//       <div className="flex justify-center gap-6 mb-4">
//         <a
//           href="https://github.com/Soyinkanaomi"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-gray-600 hover:text-blue-600 transition"
//         >
//           <Github size={22} />
//         </a>

//         <a
//           href="https://www.linkedin.com/in/naomi-soyinka-4bab44340"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-gray-600 hover:text-blue-600 transition"
//         >
//           <Linkedin size={22} />
//         </a>

//         <a
//           href="mailto:soyinkanaomi@email"
//           className="text-gray-600 hover:text-blue-600 transition"
//         >
//           <Mail size={22} />
//         </a>
//       </div>

//       {/* Quick Links */}
//       <div className="flex justify-center gap-6 text-gray-500 mb-4">
//         <a href="#about" className="hover:text-blue-600 transition">
//           About
//         </a>
//         <a href="#skills" className="hover:text-blue-600 transition">
//           Skills
//         </a>
//         <a href="#projects" className="hover:text-blue-600 transition">
//           Projects
//         </a>
//         <a href="#contact" className="hover:text-blue-600 transition">
//           Contact
//         </a>
//       </div>

//       {/* Copyright */}
//       <p className="text-gray-500 text-sm">
//         © {new Date().getFullYear()} Naomi Soyinka. All rights reserved.
//       </p>

//       {/* Scroll-to-top Button (appears after scrolling) */}
//       {showButton && (
//         <button
//           onClick={scrollToTop}
//           className="fixed right-6 bottom-6 bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition"
//           aria-label="Scroll to top"
//         >
//           <ArrowUp size={20} />
//         </button>
//       )}
//     </footer>
//   );
// };

// export default Footer;


import React, { useState, useEffect } from "react";
import { Github, Linkedin, Mail, ArrowUp,  } from "lucide-react";

const Footer: React.FC = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-gray-200 py-8 text-center relative">
      <div className="flex justify-center gap-6 mb-4">
        <a
          href="https://github.com/Soyinkanaomi"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-blue-600 transition"
        >
          <Github size={22} />
        </a>

        <a
          href="https://www.linkedin.com/in/naomi-soyinka-4bab44340"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-blue-600 transition"
        >
          <Linkedin size={22} />
        </a>

        <a
          href="mailto:soyinkanaomi@gmail.com"
          className="text-gray-600 hover:text-blue-600 transition"
        >
          <Mail size={22} />
        </a>

        {/* <a
          href="tel:+2348064015090"
          className="text-gray-600 hover:text-blue-600 transition"
        >
          <Phone size={22} />
        </a> */}
      </div>

      <div className="flex justify-center gap-6 text-gray-500 mb-4">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} Naomi Soyinka. All rights reserved.
      </p>

      {showButton && (
        <button
          onClick={scrollToTop}
          className="fixed right-6 bottom-6 bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </footer>
  );
};

export default Footer;
