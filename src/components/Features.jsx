import React from "react";

const data = [
  {
    title: "Made With Love",
    text: "Discover heartfelt hospitality in our cozy, homely accommodations.",
  },
  {
    title: "Taste",
    text: "Savor the love in every bite of our exquisite, crafted cuisine.",
  },
  {
    title: "Energy",
    text: "Feel the vibrant energy and warmth in our welcoming atmosphere.",
  },
  {
    title: "Family Recipe",
    text: "Enjoy our family recipes, carefully crafted for a taste of tradition.",
  },
];

function Features() {
  return (
    <section id="features" className="section section-light">
      <div className="section-header">
        <h3>Why Choose Us</h3>
      </div>
      <div className="features-grid">
        {data.map((item) => (
          <div key={item.title} className="feature-card">
            <div className="feature-icon">🍗</div>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
