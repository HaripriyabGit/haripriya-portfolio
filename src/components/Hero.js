import React from "react";
import "./Hero.css";

function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact").scrollIntoView({
      behavior: "smooth"
    });
  };
  return (
    <section className="hero" id="home">

      <p className="intro">Hey, I'm</p>

      <h1 className="name">
        HARIPRIYA B NAIR
      </h1>

      <div className="badge">
        Software Developer
      </div>

      <div>
        <p className="hero-description">
 Software Developer specializing in Python, Django, and React — building scalable, secure, and high-performance web applications that deliver real business impact.
</p>
      </div>

      <div className="hero-actions">
        <button className="connect-btn" onClick={scrollToContact}>
          Let's Connect →
        </button>

        <span className="email">
          haripriyabnair120@gmail.com
        </span>
      </div>

     <div 
  className="scroll-down"
  onClick={() =>
    document.getElementById("about").scrollIntoView({
      behavior: "smooth"
    })
  }
>
  <a>↓</a>
</div>

    </section>
  );
}

export default Hero;