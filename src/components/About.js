


import React from "react";
import "./About.css";
import profile from "../assets/Haripriya.jpg"; // add your image inside src/assets/

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
  <div className="about-image">
    <img src={profile} alt="Haripriya" />
  </div>

  <div className="about-content">
    <h2>About Me <span>.</span></h2>
    <p className="subtitle">
            Get to know me better
          </p>
     <p>
I am a passionate Software Developer with over 1 year of hands-on experience 
building scalable and high-performance web applications using Python, Django, 
React, and modern web technologies.

I specialize in designing RESTful APIs, optimizing database queries, and 
developing secure, role-based systems that improve operational efficiency. 
My experience includes ERP development, CRM integrations, and automation 
solutions that enhanced business workflows by up to 30%.

With a strong foundation in OOP principles and MVC architecture, I focus on 
writing clean, maintainable, and scalable code. I enjoy solving complex 
problems, learning emerging technologies, and delivering impactful digital 
solutions that drive real business value.
</p>
<div className="about-stats">
           </div>
    <div className="about-stats">
      <div className="stat-box">1+ Years Experience</div>
      
    </div>
  </div>
</div>

    </section>
  );
}

export default About;