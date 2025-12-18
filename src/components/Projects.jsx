import React, { useState, useEffect } from "react";
import { FaEdit } from "react-icons/fa";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  const [form, setForm] = useState({
    title: "",
    img: "",
    stack: "",
    demo: "",
    code: "",
  });

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // Load projects from localStorage safely
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("portfolioProjects") || "[]"
      );
      setProjects(Array.isArray(saved) ? saved : []);
    } catch {
      setProjects([]);
    }
  }, []);

  // Start editing
  const startEdit = (index) => {
    const p = projects[index];

    setForm({
      title: p.title,
      img: p.img,
      stack: p.stack.join(", "),
      demo: p.demo,
      code: p.code,
    });

    setIsEditing(true);
    setEditIndex(index);
    setShowForm(true);
  };

  // Add / Update project
  const handleSubmit = () => {
    if (!form.title) return;

    const updatedProject = {
      title: form.title,
      img: form.img,
      stack: form.stack.split(",").map((s) => s.trim()),
      demo: form.demo,
      code: form.code,
    };

    const updatedList = isEditing
      ? projects.map((p, i) => (i === editIndex ? updatedProject : p))
      : [...projects, updatedProject];

    setProjects(updatedList);
    localStorage.setItem(
      "portfolioProjects",
      JSON.stringify(updatedList)
    );

    setForm({ title: "", img: "", stack: "", demo: "", code: "" });
    setIsEditing(false);
    setEditIndex(null);
    setShowForm(false);
  };

  return (
    <section className="text-white my-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8">Portfolio / Work</h2>

        {/* ✅ GRID INSTEAD OF HORIZONTAL SCROLL */}
        <div className="
          grid gap-6
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
        ">
          {projects.map((p, i) => (
            <div
              key={i}
              className="
                bg-gray-900 p-4 rounded-xl border border-gray-700
                hover:border-blue-500 hover:-translate-y-1
                transition-all duration-300
              "
            >
              {p.img ? (
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-40 w-full object-cover rounded-lg"
                />
              ) : (
                <div className="h-40 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* Title + Edit */}
              <div className="flex justify-between items-center mt-4">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <FaEdit
                  className="text-yellow-400 cursor-pointer hover:text-yellow-300"
                  onClick={() => startEdit(i)}
                />
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-3">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 text-xs bg-gray-800 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3 mt-5">
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-blue-600 rounded text-sm hover:bg-blue-500"
                >
                  Live Demo
                </a>

                <a
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-gray-700 rounded text-sm hover:bg-gray-600"
                >
                  View Code
                </a>
              </div>
            </div>
          ))}

          {/* Add New Project Card */}
          <button
            onClick={() => {
              setShowForm(true);
              setIsEditing(false);
              setForm({ title: "", img: "", stack: "", demo: "", code: "" });
            }}
            className="
              h-48 border-2 border-dashed border-gray-600 rounded-xl
              flex justify-center items-center text-4xl text-gray-400
              hover:border-blue-500 transition
            "
          >
            +
          </button>
        </div>

        {/* Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-gray-900 p-6 rounded-xl w-96 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">
                {isEditing ? "Edit Project" : "Add Project"}
              </h3>

              {["title", "img", "stack", "demo", "code"].map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={
                    field === "stack"
                      ? "Tech stack (comma separated)"
                      : field.charAt(0).toUpperCase() + field.slice(1)
                  }
                  className="w-full p-2 mb-3 bg-gray-800 rounded"
                  value={form[field]}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                />
              ))}

              <div className="flex gap-4 mt-4">
                <button
                  onClick={handleSubmit}
                  className="flex-1 py-2 bg-green-600 rounded hover:bg-green-500"
                >
                  {isEditing ? "Update" : "Add"}
                </button>

                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-2 bg-red-600 rounded hover:bg-red-500"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
