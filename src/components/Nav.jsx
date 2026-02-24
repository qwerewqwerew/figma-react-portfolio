import { useState } from "react";

const Nav = () => {
  const [active, setActive] = useState("Home");

  const links = ["Home", "AboutMe", "Projects"];

  return (
    <nav className="nav">
      <div className="nav-logo">
        <svg width="30" height="37" viewBox="0 0 30 37" fill="none">
          <path d="M0 0 L10 37 L20 0 Z" fill="#000" />
          <path d="M10 0 L30 37 L20 0 Z" fill="#000" />
        </svg>
      </div>

      <ul className="nav-list">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className={`nav-item ${active === link ? "nav-item--active" : ""}`}
              onClick={() => setActive(link)}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
