import React, { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen(!open);
  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="navbar-logo">TFC NATION</div>

        <nav className="navbar-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="navbar-toggle" onClick={handleToggle}>
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Mobile side menu */}
      <div className={`side-menu ${open ? "side-menu-open" : ""}`}>
        <button className="side-menu-close" onClick={closeMenu}>
          ✕
        </button>
        <div className="side-menu-logo">TFC NATION</div>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#features" onClick={closeMenu}>Features</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#products" onClick={closeMenu}>Products</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      {/* overlay */}
      {open && <div className="backdrop" onClick={closeMenu} />}
    </>
  );
}

export default Navbar;
