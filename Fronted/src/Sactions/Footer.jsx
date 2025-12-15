import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {useGSAP} from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  useGSAP(() => {
    gsap.from(".footer-section", {
      y: 100,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: ".footer-section",
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  }, []);

  return (
    <footer className="footer-section bg-indigo-50 text-gray-700 body-font">
      <div className="container px-5 py-12 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
        
        {/* Left Column */}
        <div className="w-64 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left">
          <h1 className="text-2xl font-bold text-indigo-600 mb-4">Coaching Hub</h1>
          <p className="mt-2 text-sm text-gray-600">
            Empowering students with knowledge, guidance, and motivation to achieve their dreams.
          </p>
        </div>

        {/* Middle Columns */}
        <div className="flex-grow flex flex-wrap md:pl-20 -mb-10 md:mt-0 mt-10 text-center md:text-left">
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-medium text-indigo-600 tracking-widest text-sm mb-3">
              Quick Links
            </h2>
            <nav className="list-none mb-10">
              <li>
                <a className="text-gray-600 hover:text-indigo-500 transition">Home</a>
              </li>
              <li>
                <a className="text-gray-600 hover:text-indigo-500 transition">Courses</a>
              </li>
              <li>
                <a className="text-gray-600 hover:text-indigo-500 transition">Testimonials</a>
              </li>
              <li>
                <a className="text-gray-600 hover:text-indigo-500 transition">Contact</a>
              </li>
            </nav>
          </div>

          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-medium text-indigo-600 tracking-widest text-sm mb-3">
              Resources
            </h2>
            <nav className="list-none mb-10">
              <li>
                <a className="text-gray-600 hover:text-indigo-500 transition">Study Materials</a>
              </li>
              <li>
                <a className="text-gray-600 hover:text-indigo-500 transition">Blog</a>
              </li>
              <li>
                <a className="text-gray-600 hover:text-indigo-500 transition">FAQs</a>
              </li>
              <li>
                <a className="text-gray-600 hover:text-indigo-500 transition">Support</a>
              </li>
            </nav>
          </div>

          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-medium text-indigo-600 tracking-widest text-sm mb-3">
              Contact
            </h2>
            <p className="text-gray-600">Email: info@coachinghub.com</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-indigo-100">
        <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row">
          <p className="text-gray-600 text-sm text-center sm:text-left">
            © 2025 Coaching Hub — All Rights Reserved
          </p>
          <span className="inline-flex sm:ml-auto sm:mt-0 mt-2 justify-center sm:justify-start">
            <a className="text-gray-600 hover:text-indigo-500 transition">
              {/* Facebook */}
              <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
              </svg>
            </a>
            <a className="ml-3 text-gray-600 hover:text-indigo-500 transition">
              {/* Twitter */}
              <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 
                         4.48 4.48 0 00-7.86 3v1A10.66 
                         10.66 0 013 4s-4 9 5 13a11.64 
                         11.64 0 01-7 2c9 5 20 0 
                         20-11.5a4.5 4.5 0 00-.08-.83A7.72 
                         7.72 0 0023 3z"></path>
              </svg>
            </a>
            <a className="ml-3 text-gray-600 hover:text-indigo-500 transition">
              {/* Instagram */}
              <svg fill="none" stroke="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1112.63 8 
                         4 4 0 0116 11.37zm1.5-4.87h.01"></path>
              </svg>
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
