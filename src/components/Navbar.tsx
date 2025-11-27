import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import naomiLogo from "../assets/naomiLogo3.png";
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const toggleMenu = () => setIsOpen(!isOpen);

  // Detect which section is currently visible (to highlight the active link)
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const handleScroll = () => {
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 80;
        const sectionHeight = section.clientHeight;
        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          current = section.getAttribute("id") || "";
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic style for active link
  const linkClasses = (id: string) =>
    `hover:text-blue-600 transition ${
      activeSection === id ? "text-blue-600 font-semibold" : "text-gray-700"
    }`;

  return (
    // <header className="w-full bg-white shadow-sm p-[30px] flex justify-between items-center fixed top-0 left-0 h-[68px] z-50">
    <header className="fixed top-0 left-0 w-full bg-white  flex justify-between items-center px-4 md:px-8 py-3 md:py-5 z-50 h-[70px] shadow-sm">
      {/* <h1 className="text-xl font-bold text-blue-600">Naomi.dev</h1> */}

      {/* <img
        src={naomiLogo}
        alt="Naomi Soyinka Logo"
        className="h-[70px] w-[90px]"
      /> */}
      <a href="#home" aria-label="Go to homepage">
        <img
          src={naomiLogo}
          alt="Naomi Soyinka Logo"
          className="h-[70px] w-[90px]"
        />
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex space-x-8 font-medium">
        <a href="#home" className={linkClasses("home")}>
          Home
        </a>
        <a href="#about" className={linkClasses("about")}>
          About
        </a>
        <a href="#skills" className={linkClasses("skills")}>
          Skills
        </a>
        <a href="#projects" className={linkClasses("projects")}>
          Projects
        </a>
        <a href="#contact" className={linkClasses("contact")}>
          Contact
        </a>
      </nav>

      {/* Hamburger Icon (Mobile) */}
      <div className="md:hidden">
        <button onClick={toggleMenu} className="text-gray-700">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu (Animated) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-[70px] right-4 w-[200px] bg-white shadow-lg flex flex-col items-center rounded-xl py-4 text-gray-700 font-medium md:hidden"
          >
            <a
              href="#home"
              className={linkClasses("home")}
              onClick={toggleMenu}
            >
              Home
            </a>
            <a
              href="#about"
              className={linkClasses("about")}
              onClick={toggleMenu}
            >
              About
            </a>
            <a
              href="#skills"
              className={linkClasses("skills")}
              onClick={toggleMenu}
            >
              Skills
            </a>
            <a
              href="#projects"
              className={linkClasses("projects")}
              onClick={toggleMenu}
            >
              Projects
            </a>
            <a
              href="#contact"
              className={linkClasses("contact")}
              onClick={toggleMenu}
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
