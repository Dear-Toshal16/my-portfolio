import React from "react";

export default function Footer() {
  return (
    <footer className="py-6 text-center bg-white/60 text-gray-600 backdrop-blur-md border-t border-pastel/30">
      <p className="text-sm">
        © {new Date().getFullYear()} Toshal Deshmukh. All rights reserved.
      </p>
    </footer>
  );
}
