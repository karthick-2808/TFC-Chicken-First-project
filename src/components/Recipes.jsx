
import React from "react";


import grill from "../assets/grill.jpeg";
import veggie from "../assets/veggie.jpeg";
import garlic from "../assets/garlic.jpeg";

const items = [
  { name: "Grill Chicken", price: 350, img: grill },
  { name: "Veggie Chicken", price: 325, img: veggie },
  { name: "Garlic Chicken", price: 145, img: garlic },
];

function Recipes() {
  console.log("RECIPES LOADED");

  return (
    <section id="products" className="section section-light reveal">
      <div className="section-header">
        <p className="section-small-title">Check Out</p>
        <h3>Our Recipe</h3>
      </div>

      <div className="recipes-layout">
        
        <div className="recipes-text">
          <p>
            Indulge in our culinary delights where every dish is a masterpiece.
            From comforting classics to innovative creations, each recipe
            embodies a commitment to excellence.
          </p>
          <button className="btn-primary">Learn More</button>
        </div>

       
        <div className="cards-row">
          {items.map((item) => (
            <div key={item.name} className="card">
              <div className="card-image-placeholder zoom-wrapper">
                <img className="zoom-img" src={item.img} alt={item.name} />
              </div>

              <div className="card-body">
                <h4>{item.name}</h4>
                <p className="card-price">₹ {item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Recipes;
