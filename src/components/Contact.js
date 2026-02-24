import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <h1 className="Contact-title">
        Get in Touch<span>.</span>
      </h1>

     

      <div className="Contact-contact">
        <p>📧 haripriyabnair120@gmail.com</p>
        <p>📍 Kerala, India</p>
      </div>

      <div className="Contact-socials">
        <a
          href="https://github.com/HaripriyabGit"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button>GitHub</button>
        </a>
         <a
          href="https://linkedin.com/in/haripriya-b-nair-45703117a"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button>LinkedIn</button>
        </a>
        
      </div>

     <button
  className="Contact-btn"
  onClick={() =>
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=haripriyabnair120@gmail.com",
      "_blank"
    )
  }
>
  ✉ Send me an email
</button>

    </section>
  );
}

export default Contact;