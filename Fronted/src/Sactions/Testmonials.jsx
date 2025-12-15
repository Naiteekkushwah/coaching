import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Testimonials = () => {
  const sliderRef = useRef(null);

  useGSAP(() => {
    const slider = sliderRef.current;

    // Infinite horizontal scroll
    const tl = gsap.to(slider, {
      xPercent: -50,
      duration: 25,
      ease: "linear",
      repeat: -1,
    });

    // Pause on hover
    slider.addEventListener("mouseenter", () => tl.pause());
    slider.addEventListener("mouseleave", () => tl.resume());
  }, []);

  const testimonials = [
    {
      name: "John Smith",
      role: "Student",
      feedback:
        "This coaching center helped me achieve my academic goals with structured guidance and motivation.",
    },
    {
      name: "Emily Johnson",
      role: "Graduate",
      feedback:
        "The teachers are highly supportive and the learning environment is truly inspiring.",
    },
    {
      name: "Michael Brown",
      role: "Parent",
      feedback:
        "My son improved drastically in his studies after joining. Highly recommended for serious learners.",
    },
    {
      name: "Sophia Davis",
      role: "Student",
      feedback:
        "Interactive sessions and personalized attention made learning enjoyable and effective.",
    },
    {
      name: "Daniel Wilson",
      role: "Alumni",
      feedback:
        "The coaching gave me confidence and clarity in my career path. A life-changing experience.",
    },
    {
      name: "Olivia Martinez",
      role: "Student",
      feedback:
        "I loved the innovative teaching methods and the constant encouragement from mentors.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-900 via-indigo-900 to-blue-900 text-gray-200 py-16 overflow-hidden">
      <div className="container mx-auto">
        <h1 className="text-4xl text-center font-bold text-indigo-300 mb-10">
          What Our Students Say
        </h1>

        {/* Slider wrapper */}
        <div className="relative w-full overflow-hidden">
          <div
            ref={sliderRef}
            className="flex flex-nowrap space-x-6 w-max"
          >
            {testimonials.concat(testimonials).map((t, i) => (
              <div
                key={i}
                className="w-80 flex-shrink-0 border border-indigo-500/30 p-6 rounded-xl 
                           bg-gray-800 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/30 
                           transition duration-500"
              >
                <h2 className="text-lg text-white font-semibold mb-2">{t.name}</h2>
                <h3 className="text-sm text-indigo-400 mb-2">{t.role}</h3>
                <p className="text-base leading-relaxed text-gray-300">{t.feedback}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


