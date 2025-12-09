
import React from "react";
import resort from "../assets/resort.jpg"; // correct path

function About() {
  return (
    <section id="about" className="section section-light section-about">
      <div className="about-wrapper">

        <div className="about-image">
          <div className="about-image-placeholder">
            <img src={resort} alt="About us" className="about-img" /> 
          </div>
        </div>

        <div className="about-content">
          <p className="section-small-title">About Us</p>
          <h3>TFC Nation</h3>
          <p>
            Discover a haven of luxury and relaxation in our meticulously designed rooms
            and suites, ensuring a secure and memorable stay. Our hotel combines modern
            elegance with personalized service, offering comfortable beds, modern amenities
            and bespoke facilities.
          </p>

          <button className="btn-primary">Learn More</button>
        </div>

      </div>
    </section>
  );
}

export default About;
