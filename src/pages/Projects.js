import React from "react";
import "./projects.css";

const projectData = [
  {
    title: "E-Commerce Platform",
    desc: "Developed an E-commerce app using React.js with product listing, cart management, and responsive UI.",
    tech: ["React", "CSS", "Javascript"],
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    live: "https://e-commerce-app-six-rho.vercel.app/",
    code: "https://github.com/Anshigithub/E_commerce-App"
  },
  {
    title: "Tic-Tac-Toe",
    desc: "Built a Tic Tac Toe game using HTML, CSS, and JavaScript with interactive UI and game logic.",
    tech: ["HTML", "CSS", "Javascript"],
    image: "https://plus.unsplash.com/premium_photo-1673735396428-d51dc2a7a62d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    live: "https://tic-tac-toe-six-gules-76.vercel.app/",
    code: "https://github.com/Anshigithub/Tic-Tac-Toe"
  },
  {
    title: "Fitness Tracker",
    desc: "Track workouts, calories, and health data.",
    tech: ["React", "CSS"],
    image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
    live: "https://gym-website-delta-bice.vercel.app/",
    code: "https://github.com/Anshigithub/Gym-Website"
  },
  {
    title: "To Do List",
    desc: "Developed a To-Do List application using React.js with features like task management, edit functionality and filtering.",
    tech: ["React", "CSS"],
    image: "https://plus.unsplash.com/premium_photo-1684330691489-2eb2620db612?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    live: "https://to-do-list-inky-psi.vercel.app/",
    code: "https://github.com/Anshigithub/to-do-list"
  }
];

export default function Projects() {
  return (
    <section className="projects">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projectData.map((p, index) => (
          <div className="card" key={index}>
            <img src={p.image} alt="" />

            <div className="card-content">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>

              <div className="tags">
                {p.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>

              <div className="buttons">
                <a href={p.live} className="btn primary">View Demo</a>
                <a href={p.code} className="btn outline">Code</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}