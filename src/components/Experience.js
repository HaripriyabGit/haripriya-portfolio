import React from "react";
import "./Experience.css";

function Experience() {
  return (
    <section id="experience" className="experience">

      <h2 className="experience-title">
        Experience<span>.</span>
      </h2>

      <p className="experience-subtitle">
        My professional journey
      </p>

      <div className="timeline">

        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">
            <div className="experience-header">
              <h3>Software Developer</h3>
              <span className="date">April 2023 – July 2024</span>
            </div>

            <div className="company">
              Altos Technologies
            </div>

            <ul>
              <li>Developed full-stack web applications using Python, Django, React, and JavaScript.</li>
              <li>Designed and implemented RESTful APIs for seamless front-end and back-end integration.</li>
              <li>Optimized database queries, improving data retrieval speed by 25%.</li>
              <li>Applied OOP principles and MVC architecture for scalable system design.</li>
              <li>Collaborated with cross-functional teams, increasing user engagement by 20%.</li>
              <li>Mentored junior developers and conducted code reviews to maintain code quality.</li>
            </ul>

            <div className="tech-stack">
              <span>Python</span>
              <span>Django</span>
              <span>React</span>
              <span>JavaScript</span>
              <span>MySQL</span>
              <span>REST API</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;