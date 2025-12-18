import React from "react";

const skills = [
  {
    title: "HTML",
    icon: "https://cdn-icons-png.flaticon.com/512/732/732212.png"
  },
  {
    title: "CSS",
    icon: "https://cdn-icons-png.flaticon.com/512/732/732190.png"
  },
  {
    title: "JavaScript",
    icon: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
  },
  {
    title: "React",
    icon: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png"
  },
  {
    title: "Node.js",
    icon: "https://cdn-icons-png.flaticon.com/512/919/919825.png"
  },
  {
    title: "MongoDB",
    icon: "https://cdn-icons-png.flaticon.com/512/919/919836.png"
  },
  {
    title: "Express.js",
    icon: "https://www.peanutsquare.com/wp-content/uploads/2024/04/Express.png"
  },
  {
    title: "Git",
    icon: "https://cdn-icons-png.flaticon.com/512/2111/2111288.png"
  },
  {
    title: "GitHub",
    icon: "https://cdn-icons-png.flaticon.com/512/733/733553.png"
  },
  {
    title: "Tailwind CSS",
    icon: "https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg"
  },
  {
    title: "RestAPI",
    icon: "https://cdn-icons-png.flaticon.com/512/906/906324.png"
  }
];

const Skills = () => {
  return (
    <section className="text-white my-20">
      <div className="max-w-6xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold mb-14 text-center">Skills</h2>

        {/* SKILLS CARDS LIKE YOUR IMAGE */}
        <div className="flex flex-wrap justify-center gap-10">
          {skills.map((skill) => (
            <div key={skill.title} className="flex flex-col items-center">
              
              {/* Circle Icon */}
              <div className="w-28 h-28 rounded-full bg-white/10 flex justify-center items-center">
                <img 
                  src={skill.icon} 
                  className="w-14 h-14 object-contain"
                  alt={skill.title}
                />
              </div>

              {/* Label */}
              <p className="mt-3 text-lg text-gray-300">{skill.title}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
