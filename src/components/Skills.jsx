import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Database,
  Settings,
  Server,
  Monitor,
  Terminal,
  Network,
} from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Monitor className="w-6 h-6 text-pastel-dark" />,
      skills: ["React", "Tailwind CSS", "JavaScript", "Responsive Design", "Vite"],
    },
    {
      title: "Backend",
      icon: <Server className="w-6 h-6 text-pastel-dark" />,
      skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    },
    {
      title: "Core CS",
      icon: <Code className="w-6 h-6 text-pastel-dark" />,
      skills: ["OOPs", "DBMS", "Operating Systems", "Networking & Design"],
    },
    {
      title: "Development Tools",
      icon: <Settings className="w-6 h-6 text-pastel-dark" />,
      skills: ["Git", "Deployment", "Version Control"],
    },
    {
      title: "System & Shell",
      icon: <Terminal className="w-6 h-6 text-pastel-dark" />,
      skills: ["Linux", "Shell Scripting", "Automation"],
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 px-8 md:px-16 bg-pastel-light text-gray-700"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto text-center"
      >
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-pastel-dark mb-10">
          My Skills
        </h2>

        {/* Skill Cards - Horizontal Scroll */}
        <div className="flex overflow-x-auto md:overflow-visible gap-6 pb-4 px-2 scrollbar-thin scrollbar-thumb-pastel-dark/40 scrollbar-track-transparent">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="min-w-[260px] md:min-w-0 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex-1 border border-pastel/30"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                {category.icon}
                <h3 className="text-xl font-semibold text-pastel-dark">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-2 text-left pl-4">
                {category.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-gray-800 hover:text-pastel-dark transition"
                  >
                    <span className="w-2 h-2 rounded-full bg-pastel-dark"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
