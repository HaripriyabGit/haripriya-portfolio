import React from "react";
import "./Certifications.css";

function Certifications() {
  return (
    <section id="certifications" className="certifications">

      <h1 className="certifications-title">
        Certifications & Achievements<span>.</span>
      </h1>

      <div className="cert-card">
        <ul>
          <li>
            <strong>Google Business Intelligence</strong> – Coursera
          </li>

          <li>
            <strong>AI Externship</strong> – IBM
          </li>

          <li>
            <strong>IT Fest Coordinator</strong> – DAKSH2018
          </li>

          <li>
            <strong>TEDx Women Participant</strong>
          </li>
        </ul>
      </div>

    </section>
  );
}

export default Certifications;