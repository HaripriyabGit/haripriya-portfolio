import React from "react";
import "./Skills.css";

import {
  FaPython,
  FaJs,
  FaReact,
  FaPhp,
  FaHtml5,
  FaCss3Alt,
  FaGithub,

} from "react-icons/fa";


import {
SiDjango,
  SiFastapi,
  SiMysql,
  SiBootstrap,
  SiJquery,
  SiPostman,

} from "react-icons/si";
function Skills() {

  const skillData = {
    "Programming Languages": [
      { name: "Python", icon: <FaPython /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "PHP", icon: <FaPhp /> }
    ],
    "Frontend Technologies": [
      { name: "React.js", icon: <FaReact /> },
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "Bootstrap", icon: <SiBootstrap /> },
      { name: "jQuery", icon: <SiJquery /> }
    ],
    "Backend Technologies": [
      { name: "Django", icon: <SiDjango /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "REST API Development", icon: <FaJs /> }
    ],
    "Databases": [
      { name: "MySQL", icon: <SiMysql /> },
      { name: "SQL", icon: <SiMysql /> }
    ],
    "Tools & Platforms": [
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Postman", icon: <SiPostman /> },
      
    ]
  };

  return (
    <section id="skills" className="skills">

      <h2 className="skills-title">
        Skills & Expertise<span>.</span>
      </h2>

      <p className="skills-subtitle">
        Technologies and tools I use to build scalable and efficient web applications.
      </p>

      <div className="skills-wrapper">

        {Object.keys(skillData).map((category, index) => (
          <div key={index} className="skills-category">

            <h3>{category}</h3>

            <div className="skills-list">
              {skillData[category].map((skill, i) => (
                <div key={i} className="skill-pill">
                  <span className="icon"> {skill.icon} </span>  
                  {skill.name}
                </div>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;