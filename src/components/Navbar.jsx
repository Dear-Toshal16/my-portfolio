import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-pastel-dark">Toshal.</h1>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-pastel-dark"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul
          className={`md:flex md:items-center absolute md:static bg-white md:bg-transparent w-full left-0 md:w-auto transition-all duration-300 ease-in-out ${
            open ? "top-14" : "top-[-300px]"
          }`}
        >
          {links.map((link) => (
            <li key={link.name} className="mx-4 my-2 md:my-0">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-gray-700 hover:text-pastel-dark font-medium transition"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
