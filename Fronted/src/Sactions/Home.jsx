import React, { useRef } from "react";
import Navbar from "../components/Navbar";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const contentRef = useRef(null);
  const headingRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    gsap.from(headingRef.current, {
      y: -40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 90%",
      },
    });

    gsap.from(contentRef.current, {
      x: -80,
      opacity: 0,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: contentRef.current,
        start: "top 85%",
      },
    });

    gsap.from(imageRef.current, {
      x: 80,
      opacity: 0,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 85%",
      },
    });
  }, []);

  return (
    <div className="min-h-screen w-screen bg-gradient-to-b bg-[#F5F7FA] text-gray-900 font-poppins">
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row justify-between items-center min-h-screen px-6 md:px-16 pt-[12vh]">
        
        {/* Left Content */}
        <div ref={contentRef} className="w-full md:w-1/2 space-y-6 md:pr-10">
          <h1 ref={headingRef} className="text-4xl md:text-5xl font-bold text-indigo-700 leading-snug">
            Best Coaching To Shape Your Future
          </h1>

          <p className="text-lg md:text-xl text-gray-700">
            We help students build confidence, sharpen skills, and achieve success through structured programs and expert guidance.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800">Our Programs</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>📘 Spoken English – Speak fluently and confidently in everyday and professional life.</li>
            <li>💻 Coding – Learn programming step by step with real projects and hands-on practice.</li>
            <li>🌟 Personality Development – Improve communication, leadership, and overall personality growth.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-800">Why Choose Us?</h2>
          <p className="text-gray-700">
            ✔ Experienced mentors who guide you personally <br />
            ✔ Practical learning with real-world examples <br />
            ✔ Supportive environment for every student’s growth
          </p>

          <button className="px-6 mb-10 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300">
            🚀 Enroll Now
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            ref={imageRef}
            className="rounded-lg shadow-lg object-cover w-full h-80 md:h-[500px]"
            src="https://media.istockphoto.com/id/1590835783/vector/business-office-connection-working-concept-people-character-vector-design.jpg?s=612x612&w=0&k=20&c=-cy8P7K5VtRi_JZVJkoP5QVMw2KugTxF2J8k3MsdlsQ="
            alt="Students learning together"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;

