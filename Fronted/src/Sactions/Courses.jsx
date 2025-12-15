import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const courses = [
  {
    id: 1,
    title: "Mathematics Foundation",
    desc: "Strong basics in algebra, geometry, and trigonometry with weekly practice tests.",
    duration: "8 weeks",
    level: "Beginner",
  },
  {
    id: 2,
    title: "Physics Booster",
    desc: "Concepts explained with real-life examples, experiments, and doubt-clearing sessions.",
    duration: "10 weeks",
    level: "Intermediate",
  },
  {
    id: 3,
    title: "Chemistry Crash Course",
    desc: "Quick revision of organic, inorganic, and physical chemistry with memory hacks.",
    duration: "6 weeks",
    level: "Fast Track",
  },
  {
    id: 4,
    title: "Biology Essentials",
    desc: "Detailed diagrams, NCERT focus, and practice questions for competitive exams.",
    duration: "9 weeks",
    level: "Beginner",
  },
  {
    id: 5,
    title: "JEE Prep Strategy",
    desc: "Mock tests, performance tracking, and exam strategies for top ranks.",
    duration: "12 weeks",
    level: "Advanced",
  },
  {
    id: 6,
    title: "NEET Crash Program",
    desc: "Focused modules, practice papers, and time management tips for NEET aspirants.",
    duration: "10 weeks",
    level: "Fast Track",
  },
];

const Courses = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(() => {
    const cards = cardsRef.current;

    gsap.set(cards, { opacity: 0, y: 50 });
    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 bg-gradient-to-r from-[#F5F7FA] to-[#E8ECF3] text-gray-900 font-poppins"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-6 text-indigo-600">
          Our Courses
        </h2>
        <p className="text-center font-medium text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose from our student‑friendly programs designed to build strong concepts, boost confidence, and prepare you for success.
        </p>

        {/* Course Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, idx) => (
          <div
  key={course.id}
  ref={(el) => (cardsRef.current[idx] = el)}
  className="bg-white rounded-xl shadow-lg p-6 transition duration-300 ease-out hover:scale-105 hover:shadow-indigo-400/40"
>
  <h3 className="text-2xl font-semibold mb-2 text-indigo-600">
    {course.title}
  </h3>
  <p className="text-gray-700 mb-4">{course.desc}</p>
  <div className="flex items-center justify-between mb-4">
    <span className="inline-block bg-indigo-600 text-white text-sm px-3 py-1 rounded-full">
      {course.duration}
    </span>
    <span className="text-sm text-gray-500">{course.level}</span>
  </div>
  <div className="flex gap-3">
    <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
      Enroll Now
    </button>
    <button className="border border-gray-400 hover:border-indigo-500 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition">
      Syllabus
    </button>
  </div>
</div>

          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;

