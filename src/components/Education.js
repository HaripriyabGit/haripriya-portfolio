import React from "react";
import "./Education.css";

function Education() {

  const educationData = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Kristu Jyoti College of Management and Technology",
      duration: "2018 - 2021",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Kristu Jyoti College of Management and Technology",
      duration: "2015 - 2018",
    }
  ];

  return (
    <section id="education" className="education">

      <h2 className="education-title">
        Education<span>.</span>
      </h2>

      <p className="education-subtitle">
        My academic background that shaped my technical foundation.
      </p>

      <div className="education-container">
        {educationData.map((item, index) => (
          <div key={index} className="education-card">

            <div className="education-header">
              <h3>{item.degree}</h3>
              <span className="duration">{item.duration}</span>
            </div>

            <h4>{item.institution}</h4>
            <p>{item.description}</p>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Education;