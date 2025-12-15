import React, { useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-scroll";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // GSAP animation for Contact button + desktop menu
 useGSAP(() => {
  // Navbar fade-in
  gsap.from("#Nav", { opacity: 0, duration: 0.8 });

  // Logo top से नीचे आते हुए
  gsap.from(".logo", {
    y: -50,          // ऊपर से 50px नीचे आएगा
    opacity: 0,      // शुरू में invisible
    duration: 0.8,
    ease: "power3.out",
  });

  // Menu items staggered animation
  gsap.from("#menu-item", {
    y: -30,          // ऊपर से आएंगे
    opacity: 0,
    stagger: 0.2,
    duration: 0.6,
    ease: "power2.out",
  });

  // Contact button bounce effect
  gsap.from(".contact-btn", {
    y: -20,
    opacity: 0,
    scale: 0.8,
    duration: 1,
    ease: "bounce.out",
  });
}, []);


  // Animate mobile menu when opened
  useGSAP(() => {
    if (isOpen) {
      gsap.from(".mobile-menu a", {
        x: -50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      });
    }
  }, [isOpen]);

  return (
    <nav className="Nav h-[10vh] fixed top-0 left-0 w-full z-50 bg-[rgba(0,0,0,0.3)] shadow-md text-white font-poppins flex justify-between px-7 items-center font-medium">
      {/* Logo */}
      <div className="logo font-bold text-xl">CoachingLogo</div>

      {/* Desktop Menu */}
 <div className="hidden md:flex mt-6 ">
 
   <Link
to={'Home'}
      smooth={true}
      duration={600}
      offset={-80}
      id="menu-item"
      className=" px-4 py-2 bottom-0 font-medium
                 text-white hover:text-blue-700
                 cursor-pointer rounded-md 
                 transition-transform hover:scale-105"
    >
  Home
    </Link>
     <Link
to="About"
      smooth={true}
      duration={600}
      offset={-80}
      id="menu-item"
      className=" px-4 py-2 bottom-0 mt-[30px]
                 text-white hover:text-blue-700
                 font-semibold cursor-pointer rounded-md 
                 transition-transform hover:scale-105"
    >
About
    </Link>
     <Link
to="Courses"
      smooth={true}
      duration={600}
      offset={-80}
      id="menu-item"
      className=" px-4 py-2 bottom-0 mt-[30px]
                 text-white hover:text-blue-700
                 font-semibold cursor-pointer rounded-md 
                 transition-transform hover:scale-105"
    >
Courses
    </Link>
     <Link
     to="Testimonials"
      smooth={true}
      duration={600}
      offset={-80}
      id="menu-item"
      className=" px-4 py-2 bottom-0 mt-[30px]
                 text-white hover:text-blue-700
                 font-semibold cursor-pointer rounded-md 
                 transition-transform hover:scale-105"
    >
    Testimonials
    </Link>
</div>

      {/* Contact Button */}
      <div>
        <a
          href="#Content"
          className="hidden md:flex contact-btn items-center gap-2 px-4 py-2 
                     bg-gradient-to-r from-pink-500 to-purple-500 text-white 
                     rounded-lg shadow-lg transition-all duration-300 
                     hover:scale-110 hover:shadow-xl hover:animate-bounce"
        >
          <FaPhoneAlt className="text-sm" /> Contact
        </a>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="black"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu absolute top-[10vh] left-0 w-full bg-white shadow-md flex flex-col items-center space-y-5 py-5 md:hidden font-medium">
         <Link
to="Home"
  onClick={() => setIsOpen(!isOpen)}
      smooth={true}
      duration={600}
      offset={-80}
      id="menu-item"
      className=" px-4 py-2 bottom-0 
                 text-black hover:text-indigo-300 
                 font-semibold cursor-pointer rounded-md 
                 transition-transform hover:scale-105"
    >
  Home
    </Link>
     <Link
to="About"
  onClick={() => setIsOpen(!isOpen)}
      smooth={true}
      duration={600}
      offset={-80}
      id="menu-item"
      className=" px-4 py-2 bottom-0 mt-[30px] ml-[90px]
                 text-black hover:text-indigo-300 
                 font-semibold cursor-pointer rounded-md 
                 transition-transform hover:scale-105"
    >
About
    </Link>
     <Link
to="Courses"
  onClick={() => setIsOpen(!isOpen)}
      smooth={true}
      duration={600}
      offset={-80}
      id="menu-item"
      className=" px-4 py-2 bottom-0 mt-[30px] ml-[90px]
                 text-black hover:text-indigo-300 
                 font-semibold cursor-pointer rounded-md 
                 transition-transform hover:scale-105"
    >
Courses
    </Link>
     <Link
     to="Testimonials"
       onClick={() => setIsOpen(!isOpen)}
      smooth={true}
      duration={600}
      offset={-80}
      id="menu-item"
      className=" px-4 py-2 bottom-0 mt-[30px] ml-[90px]
                 text-black hover:text-indigo-300 
                 font-semibold cursor-pointer rounded-md 
                 transition-transform hover:scale-105"
    >
    Testimonials
    </Link>

       <div className=" contact-btn flex items-center gap-2 px-4 py-2 
                     bg-gradient-to-r from-pink-500 to-purple-500 text-white 
                     rounded-lg shadow-lg transition-all duration-300 
                     hover:scale-110 hover:shadow-xl hover:animate-bounce">
          
      
         <Link  onClick={() => setIsOpen(!isOpen)}  smooth={true}
      duration={600}
      offset={-80} to="Content">
          <FaPhoneAlt className="text-sm" /> Contact
         </Link>
    
         
     
      </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
