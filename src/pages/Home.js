import React from "react";
import { Link } from "react-router-dom";
import profileImg from "../assets/profile.jpeg";
import About from "./About";
import Contact from "./Contact";
import Projects from "./Projects";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            Hi, I'm <span>Anshika Singh</span>
          </h1>
          <h2>Frontend Developer</h2>
          <p>I build modern and responsive websites using React.</p>

          <div className="buttons">
            <Link to="/projects" className="btn primary">View Projects</Link>
            <Link to="/contact" className="btn outline">Contact Me</Link>
          </div>
        </div>

        <div className="hero-right">
          <img src={profileImg} alt="profile" />
        </div>
      </section>

      {/* Scroll Sections */}
      <About />
      <Projects />
      <Contact />
      
    </div>
  );
}