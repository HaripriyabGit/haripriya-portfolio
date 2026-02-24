import React from "react";
import "./Projects.css";

function Projects() {

  const projects = [
    {
      title: "Vyapar Accounting System",
      role: "Software Developer",
      duration: "03/2024 - 06/2024",
      points: [
        "Automated GST billing, vendor payments & expense management using Vyapar ERP.",
        "Customized invoice templates & reporting formats for SME businesses.",
        "Migrated financial data from legacy systems ensuring accuracy.",
        "Improved vendor/customer reconciliation by 15% using automated reminders."
      ],
      tech: ["Python", "Vyapar ERP", "Accounting", "Automation"]
    },
    {
      title: "FINSYS ERP Development",
      role: "Python Developer",
      duration: "12/2023 - 02/2024",
      points: [
        "Developed scalable ERP system using Django (MVC architecture).",
        "Built Inventory, HR & Finance modules using Python, Django & MySQL.",
        "Designed REST APIs for seamless inter-module communication.",
        "Optimized complex queries improving system performance by 30%.",
        "Delivered ERP features for 200+ users with role-based access control."
      ],
      tech: ["Python", "Django", "MySQL", "REST API"]
    },
    {
      title: "Zoho Books CRM Integration",
      role: "Python Developer",
      duration: "08/2023 - 11/2023",
      points: [
        "Integrated Zoho Books CRM with internal ERP using Django REST & Zoho APIs.",
        "Automated invoice generation & payment reminders reducing manual effort by 30%.",
        "Customized vendor & reporting modules.",
        "Enhanced UI/UX using React & JavaScript.",
        "Built secure token-based authentication for API interactions."
      ],
      tech: ["Python", "Django REST", "React", "Zoho API", "JavaScript"]
    }
  ];

  return (
    <section id="projects" className="projects">

      <h2 className="projects-title">
        Projects<span>.</span>
      </h2>

      <p className="projects-subtitle">
        Selected works demonstrating my expertise in full-stack development.
      </p>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card">

            <div className="project-header">
              <h3>{project.title}</h3>
              <span className="duration">{project.duration}</span>
            </div>

            <p className="role">{project.role}</p>

            <ul>
              {project.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            <div className="tech-stack">
              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Projects;