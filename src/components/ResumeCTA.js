import React from "react";
import "./ResumeCTA.css";

function ResumeCTA() {
  return (
    <section className="resume-cta">

      <div className="cta-card">

        <h2>
          Want to know more<span>?</span>
        </h2>

        <p>
          Download my resume for a detailed look at my experience,
          skills, and education.
        </p>

        <a
          href={`${process.env.PUBLIC_URL}/haripriyabnair_resume.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn"
        >
          📄 View Resume
        </a>

      </div>

    </section>
  );
}

export default ResumeCTA;