


import React from "react";

const Projects: React.FC = () => {
  const projects = [
    // {
    //   title: "Personal Portfolio",
    //   description:
    //     "A responsive personal portfolio website built with React, TypeScript, and Tailwind CSS.",
    //   tech: ["React", "TypeScript", "Tailwind CSS"],
    // },
    // {
    //   title: "To-Do List App",
    //   description:
    //     "A simple and interactive to-do list with add, edit, and delete functionality.",
    //   tech: ["React", "LocalStorage", "useState"],
    // },
    // {
    //   title: "Spotify Clone (UI)",
    //   description:
    //     "A Spotify-inspired homepage with playlists and trending music sections.",
    //   tech: ["React", "Tailwind", "API Mock Data"],
    // },

    {
      title: "Personal Portfolio",
      description:
        "A responsive personal portfolio website built with React, TypeScript, and Tailwind CSS.",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      liveUrl: "#", // Link to the live site
      repoUrl: "https://github.com/Soyinkanaomi/portfolio", // Link to GitHub
    },
    {
      title: "To-Do List App",
      description:
        "A simple and interactive to-do list with add, edit, and delete functionality.",
      tech: ["React", "LocalStorage", "useState"],
      liveUrl: "#",
      repoUrl: "https://github.com/Soyinkanaomi/todo-app",
    },
    {
      title: "Spotify Clone (UI)",
      description:
        "A Spotify-inspired homepage with playlists and trending music sections.",
      tech: ["React", "Tailwind", "API Mock Data"],
      liveUrl: "#",
      repoUrl: "https://github.com/Soyinkanaomi/todo-app",
    },
  ];

  return (
    // <section id="projects" className="bg-gray-100 py-16">
    <section id="projects" className="bg-gray-100 px-6 md:px-10 py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-10 text-center">
        <h2 className="text-3xl font-bold mb-6 text-black text-center">
          My Projects
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition duration-300 flex flex-col justify-between h-full"
            >
              <div className="flex-grow">
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed min-h-[80px]">
                  {project.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Equal Button Section */}
              {/* <div className="mt-auto">
                <button className=" bg-blue-600 text-white py-2 w-full rounded-lg font-medium hover:bg-blue-700 transition">
                  View Project
                </button>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
