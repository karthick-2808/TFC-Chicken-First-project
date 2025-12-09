import React from "react";
import leg from "../assets/leg.jpg";

function Hero() {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${leg})` }}>
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-subtitle">Discover The Secret To Taste</p>
        <h1 className="hero-title">Tender Fried Chicken</h1>
        <button className="btn-primary">Learn More</button>
      </div>
    </section>
  );
}

export default Hero;
