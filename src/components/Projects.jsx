import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Auction App",
    desc: "A full-stack bidding platform with real-time updates and secure authentication.",
    tech: "React, Node.js, MongoDB, WebSockets",
    image: "/projects/auction-img.png",
    link: "#",
  },
  {
    title: "Learning Management System",
    desc: "An interactive platform for managing courses, quizzes, and progress tracking.",
    tech: "React, Express, MongoDB",
    image: "/projects/learning-img.png",
    link: "#",
  },
  {
    title: "Portfolio Website",
    desc: "A responsive, fast, and minimal portfolio built with Vite and Tailwind CSS.",
    tech: "React, Vite, Tailwind CSS",
    image: "/projects/portfolio-img.png",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-8 md:px-16 bg-pastel-light">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center text-pastel-dark mb-12">
          Projects
        </h2>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {projects.map((p, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transform transition-all duration-300"
            >
              {/* Image */}
              <div className="relative group">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-48 object-cover group-hover:opacity-85 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pastel-dark/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-pastel-dark mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-700 mb-3 leading-relaxed">{p.desc}</p>
                <p className="text-sm text-gray-600 mb-4 italic">{p.tech}</p>
                <a
                  href={p.link}
                  className="inline-block font-semibold text-pastel-dark hover:underline"
                >
                  View Project →
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
