import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Auction App",
    desc: "A full-stack bidding platform with real-time updates and secure authentication.",
    tech: ["React", "Node.js", "MongoDB", "WebSockets"],
    image: "/projects/auction-img.png",
    liveLink: "#",
    githubLink: "#",
    featured: true,
  },
  {
    title: "Learning Management System",
    desc: "An interactive platform for managing courses, quizzes, and progress tracking.",
    tech: ["React", "Express", "MongoDB"],
    image: "/projects/learning-img.png",
    liveLink: "https://lms-gs.vercel.app/",
    githubLink: "https://github.com/Dear-Toshal16/learningManage",
    featured: false,
  },
  {
    title: "Portfolio Website",
    desc: "A responsive, fast, and minimal portfolio built with Vite and Tailwind CSS.",
    tech: ["React", "Vite", "Tailwind CSS"],
    image: "/projects/portfolio-img.png",
    liveLink:"https://my-portfolio-brown-eta.vercel.app/",
    githubLink:"https://github.com/Dear-Toshal16/my-portfolio",
    featured: false,
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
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
    <section id="projects" className="py-20 px-8 md:px-16 bg-pastel-light relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-pastel/30 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-pastel-dark/20 rounded-full blur-2xl"></div>
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pastel-dark mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent works that showcase my skills in full-stack development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -8,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="group cursor-pointer"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl border border-pastel/40 hover:border-pastel/60 transition-all duration-500 overflow-hidden h-full flex flex-col">
                
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-pastel-dark/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-pastel-dark text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  )}
                  
                  {/* Tech Stack Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="bg-white/20 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-pastel-dark mb-3 group-hover:text-pastel-darker transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-700 mb-4 leading-relaxed flex-1">
                    {project.desc}
                  </p>
                  
                  {/* Tech Stack (visible on mobile) */}
                  <div className="flex flex-wrap gap-2 mb-4 lg:hidden">
                    {project.tech.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="bg-pastel-light text-pastel-dark text-xs px-2 py-1 rounded-full border border-pastel/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-pastel/30">
                    <div className="flex gap-3">
                      <motion.a
                        href={project.liveLink}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 bg-pastel-dark text-white px-4 py-2 rounded-lg hover:bg-pastel transition-all duration-300 text-sm font-semibold"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </motion.a>
                      <motion.a
                        href={project.githubLink}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 border border-pastel-dark text-pastel-dark px-4 py-2 rounded-lg hover:bg-pastel-dark hover:text-white transition-all duration-300 text-sm font-semibold"
                      >
                        <Github size={16} />
                        Code
                      </motion.a>
                    </div>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="hidden lg:flex items-center text-pastel-dark group-hover:text-pastel-darker transition-colors"
                    >
                      <ArrowRight size={20} />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            Interested in seeing more of my work?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-pastel-dark text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:bg-pastel transition-all duration-300"
          >
            Get In Touch
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}