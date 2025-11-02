import React from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-8 md:px-16 bg-pastel-dark text-white text-center rounded-t-3xl"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Let’s collaborate or chat about new opportunities.  
          I’m open to freelance, full-time, and creative projects.
        </p>

        {/* Animated Social Icons */}
        <div className="flex justify-center gap-6 mb-10">
          {[
            {
              href: "mailto:toshaldeshmukh3@gmail.com",
              icon: <Mail size={24} />,
              label: "Email",
            },
            {
              href: "https://github.com/Dear-Toshal16",
              icon: <Github size={24} />,
              label: "GitHub",
            },
            {
              href: "https://www.linkedin.com/in/toshal-deshmukh-101a51333?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
              icon: <Linkedin size={24} />,
              label: "LinkedIn",
            },
          ].map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : "_self"}
              rel="noopener noreferrer"
              aria-label={link.label}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-pastel-dark p-3 rounded-full shadow-md hover:bg-pastel-light transition-colors duration-300"
            >
              {link.icon}
            </motion.a>
          ))}
        </div>

        {/* Animated "Say Hello" Button */}
        <motion.a
          href="mailto:toshaldeshmukh3@gmail.com"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block bg-white text-pastel-dark font-semibold px-8 py-3 rounded-full shadow-md hover:bg-pastel-light transition-all duration-300"
        >
          Say Hello 👋
        </motion.a>
      </motion.div>
    </section>
  );
}
