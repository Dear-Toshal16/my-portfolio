import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Server,
  Monitor,
  TerminalSquare,
  Settings2,
  Cpu,
  Sparkles,
} from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Monitor className="w-8 h-8" />,
      skills: ["React", "Tailwind CSS", "JavaScript", "Responsive Design", "Vite"],
    },
    {
      title: "Backend",
      icon: <Server className="w-8 h-8" />,
      skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    },
    {
      title: "Core CS",
      icon: <Cpu className="w-8 h-8" />,
      skills: ["OOPs", "DBMS", "Operating Systems", "Networking & Design"],
    },
    {
      title: "Development Tools",
      icon: <Settings2 className="w-8 h-8" />,
      skills: ["Git", "Deployment", "Version Control"],
    },
    {
      title: "System & Shell",
      icon: <TerminalSquare className="w-8 h-8" />,
      skills: ["Linux", "Shell Scripting", "Automation"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section
      id="skills"
      className="py-20 px-8 md:px-16 bg-pastel-light text-gray-700 relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-pastel/30 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-pastel-dark/20 rounded-full blur-2xl"></div>
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Heading */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-pastel-dark" />
            <h2 className="text-4xl md:text-5xl font-bold text-pastel-dark">
              My Skills
            </h2>
            <Sparkles className="w-8 h-8 text-pastel-dark" />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skill Cards Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="group cursor-pointer"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl p-6 border border-pastel/40 hover:border-pastel/60 transition-all duration-500 h-full flex flex-col">
                
                {/* Header with Icon */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-pastel-dark text-white shadow-md group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-pastel-dark group-hover:text-pastel-darker transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <ul className="space-y-3 flex-1">
                  {category.skills.map((skill, i) => (
                    <motion.li
                      key={i}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 text-gray-700 group-hover:text-gray-800 transition-colors p-2 rounded-lg hover:bg-pastel-light/50"
                    >
                      <div className="w-2 h-2 rounded-full bg-pastel-dark shadow-sm"></div>
                      <span className="font-medium text-sm">{skill}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Footer Accent */}
                <div className="mt-4 h-1 rounded-full bg-pastel-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Proficiency Section */}
        <motion.div
          variants={itemVariants}
          className="mt-16 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-pastel/40"
        >
          <h3 className="text-2xl font-bold text-center text-pastel-dark mb-8">
            Skill Proficiency
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { skill: "React & Frontend", level: 90 },
              { skill: "Node.js & Backend", level: 85 },
              { skill: "Database Design", level: 80 },
              { skill: "System Design", level: 75 },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm font-medium text-gray-700">
                  <span>{item.skill}</span>
                  <span>{item.level}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    transition={{ duration: 1.5, delay: index * 0.2 }}
                    className="h-full bg-pastel-dark rounded-full shadow-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}