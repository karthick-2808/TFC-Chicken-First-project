import React from "react";

function Contact() {
  return (
    <section id="contact" className="section section-contact">
      <div className="contact-wrapper">
        <div className="contact-info">
          <h4>Address</h4>
          <p>Kalavasal, Madurai</p>
          <p>PinCode: 625016</p>

          <h4>Email</h4>
          <p>karthickmd28@gmail.com</p>

          <h4>Telephone</h4>
          <p>+91 8489748036</p>
        </div>

        <div className="contact-form-card">
          <h3>Contact Us</h3>
          <form className="contact-form">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <textarea rows="4" placeholder="Message" />
            <button type="submit" className="btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
