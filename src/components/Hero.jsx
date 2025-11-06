import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[90vh] flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-20 py-16 gap-10 md:gap-6"
    >
      {/* Left Text Section */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-left max-w-xl"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-pastel-dark">
          Hi, I’m <span className="text-pastel">Toshal Deshmukh</span>
        </h2>

        <p className="text-xl md:text-2xl mb-4 text-rose font-semibold">
          <TypeAnimation
            sequence={[
              "Full Stack Web Developer", 1000,
              "Problem Solver", 1000,
              "Continuous Learner", 1000,
              "Tech Enthusiast", 1000,
            ]}
            wrapper="span"
            cursor={true}
            repeat={Infinity}
          />
        </p>

        <p className="text-lg leading-relaxed mb-8 text-gray-700">
          Engineering scalable solutions with clarity, speed, and purpose
        </p>

        <a
          href="#contact"
          className="inline-block bg-pastel-dark text-white px-8 py-3 rounded-full hover:bg-pastel transition font-semibold shadow-lg"
        >
          Get in Touch
        </a>
      </motion.div>

      {/* Right Image Section */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex justify-center md:justify-end"
      >
        <div className="w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden shadow-xl border-4 border-pastel-dark">
          <img
            src="/hero-image.png"
            alt="Developer illustration"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
