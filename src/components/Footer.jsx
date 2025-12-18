import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-20 py-10 bg-white/5 backdrop-blur-md text-white border-t border-white/10">

      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-4">

        <h3 className="text-xl font-semibold">Connect With Me</h3>

        <div className="flex gap-6 text-3xl">
          <a 
            href="https://github.com/keerthi23-priya" 
            target="_blank"
            className="hover:text-green-400 transition"
          >
            <FaGithub />
          </a>

          <a 
            href="https://www.linkedin.com/in/keerthi-priya-samineni" 
            target="_blank"
            className="hover:text-green-400 transition"
          >
            <FaLinkedin />
          </a>

          <a 
            href="mailto:keerthipriya.it02@gmail.com"
            className="hover:text-green-400 transition"
          >
            <FaEnvelope />
          </a>
        </div>

        <p className="text-gray-400 text-sm mt-4">
          © {new Date().getFullYear()} Keerthi Priya — All Rights Reserved
        </p>

      </div>
    </footer>
  );
};

export default Footer;
