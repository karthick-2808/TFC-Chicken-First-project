import React from "react";

import grilled from "../assets/grilled.jpg";
import tender from "../assets/tender.jpg";
import delivery from "../assets/delivery.jpg";

const services = [
  {
    title: "Custom Recipes",
    text: "Experience our bespoke menu, crafted with care and passion.",
    img: grilled,
  },
  {
    title: "Delivery",
    text: "Convenient home delivery for our delicious menu offerings.",
    img: delivery,
  },
  {
    title: "Tender Chicken",
    text: "Tender chicken, expertly prepared for a delightful dining experience.",
    img: tender,
  },
];

function Services() {
  return (
    <section id="services" className="section section-light reveal">
      <div className="section-header">
        <p className="section-small-title">Explore</p>
        <h3>Our Services</h3>
      </div>

      <div className="cards-row">
        {services.map((item, i) => (
          <div key={i} className="card service-card">
            <div className="card-image-placeholder zoom-wrapper">
              <img src={item.img} alt={item.title} className="zoom-img" />
            </div>

            <div className="card-body">
              <h4>{item.title}</h4>
              <p>{item.text}</p>
              <button className="btn-outline">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
