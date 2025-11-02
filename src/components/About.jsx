import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-8 md:px-16 bg-pastel-light text-gray-700"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto text-center"
      >
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-pastel-dark mb-10">
          About Me
        </h2>

        {/* Content Card */}
        <div className="bg-white/60 backdrop-blur-sm shadow-lg rounded-2xl p-8 md:p-12 border border-pastel/30">
          <p className="text-lg leading-relaxed mb-6">
            Hey there 👋 I’m{" "}
            <span className="font-semibold text-pastel-dark">
              Toshal Deshmukh
            </span>
            , a{" "}
            <span className="font-semibold text-pastel-dark">
              Full-Stack Web Developer
            </span>{" "}
            who loves crafting seamless digital experiences that feel elegant
            and effortless.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            With a strong foundation in{" "}
            <span className="font-semibold text-pastel-dark">
              Data Structures and Algorithms
            </span>{" "}
            and hands-on expertise in the{" "}
            <span className="font-semibold text-pastel-dark">MERN stack</span>,
            I focus on building applications that are not only{" "}
            <span className="italic">fast</span> and{" "}
            <span className="italic">scalable</span> but also{" "}
            <span className="italic">clean in code and design</span>.
          </p>

          <p className="text-lg leading-relaxed mb-8">
            I enjoy turning ideas into reality through technology, whether it’s
            optimizing backend logic, designing intuitive UIs, or automating
            workflows. When I’m not coding, you’ll find me exploring tech trends
            or improving my problem-solving skills.
          </p>

          {/* ✅ View Resume Button */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-pastel-dark text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-pastel transition-all duration-300"
          >
            View Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
