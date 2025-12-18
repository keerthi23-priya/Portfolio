import React from "react";

const Navbar = ({ refs }) => {
  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="w-full flex justify-center mt-6">
      <div className="flex items-center justify-between gap-10 px-10 py-4 rounded-full bg-[#3b250e]/90 backdrop-blur-xl max-w-5xl w-full">

        <div
          className="text-xl font-bold cursor-pointer"
          onClick={() => scrollTo(refs.aboutRef)}
        >
          &lt;/&gt; Keerthi Priya
        </div>

        <ul className="hidden md:flex gap-10 text-white/90 text-lg font-medium">
          <li onClick={() => scrollTo(refs.aboutRef)} className="cursor-pointer hover:text-white">About</li>
          <li onClick={() => scrollTo(refs.skillsRef)} className="cursor-pointer hover:text-white">Skills</li>
          <li onClick={() => scrollTo(refs.projectsRef)} className="cursor-pointer hover:text-white">Projects</li>
          <li onClick={() => scrollTo(refs.contactRef)} className="cursor-pointer hover:text-white">Contact</li>
        </ul>

        <button
          onClick={() => scrollTo(refs.contactRef)}
          className="px-6 py-2 rounded-full bg-linear-to-r from-blue-500 to-green-400"
        >
          Let’s Connect
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
