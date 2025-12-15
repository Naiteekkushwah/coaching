import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const circleRef = useRef(null);

  useGSAP(() => {
    // Content animation
    gsap.from(contentRef.current, {
      y: -60,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });

    // Image animation
    gsap.from(imageRef.current, {
      x: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });
  }, []);

  // Mouse circle effect
  const handleMouseMove = (e) => {
    const circle = circleRef.current;
    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    gsap.to(circle, {
      x: x - 50,
      y: y - 50,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#F5F7FA] text-gray-600 body-font font-medium py-20"
    >
      <div className="container mx-auto flex flex-wrap px-5 items-center">
        
        {/* Left Content */}
        <div
          ref={contentRef}
          className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10"
        >
          <div className="w-full sm:p-4 px-4 mb-6">
            <h1 className="title-font font-bold text-3xl mb-4 text-indigo-600">
              About Our Coaching
            </h1>
            <p className="leading-relaxed text-gray-600">
              We provide student‑friendly coaching with expert mentors, clear concepts,
              regular tests, and personalized guidance to help you achieve your goals.
            </p>
          </div>

          {/* Stats */}
          <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
            <h2 className="title-font font-medium text-3xl text-[#333333]">5K+</h2>
            <p className="leading-relaxed">Students</p>
          </div>
          <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
            <h2 className="title-font font-medium text-3xl text-[#333333]">120+</h2>
            <p className="leading-relaxed">Courses</p>
          </div>
          <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
            <h2 className="title-font font-medium text-3xl text-[#333333]">95%</h2>
            <p className="leading-relaxed">Success Rate</p>
          </div>
          <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
            <h2 className="title-font font-medium text-3xl text-[#333333]">50+</h2>
            <p className="leading-relaxed">Mentors</p>
          </div>
        </div>

        {/* Right Image */}
        <div
          ref={imageRef}
          className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0 relative group"
          onMouseMove={handleMouseMove}
        >
          <img
            className="object-cover object-center w-full h-full rounded-lg shadow-lg transform transition duration-500 group-hover:scale-105"
            src="upscalemedia-transformed (3).jpeg"
            alt="Coaching classroom"
          />
          {/* Circle */}
          <div
            ref={circleRef}
            className="absolute top-0 left-0 w-24 h-24 rounded-full bg-indigo-300 opacity-30 pointer-events-none mix-blend-screen"
          ></div>
        </div>
      </div>
    </section>
  );
};

export default About;
