import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <button
          className="iconBtn"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>

        <div className="topbar__logo">FRAM</div>

        <div className="cartBubble" aria-label="Cart items">
          0
        </div>
      </div>

      {open && (
        <div className="popover">
          <div className="popover__header">
            <button
              className="iconBtn"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>

            <div className="popover__logo">FRAM</div>
            <div />
          </div>

          <nav className="popover__nav" aria-label="Mobile navigation">
            <NavLink to="/products" onClick={() => setOpen(false)}>
              PRODUCTS
            </NavLink>
            <NavLink to="/chat" onClick={() => setOpen(false)}>
              CHAT
            </NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)}>
              CONTACT
            </NavLink>
            <NavLink to="/map" onClick={() => setOpen(false)}>
              FARMS
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}