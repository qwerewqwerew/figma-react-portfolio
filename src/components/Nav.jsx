import { NavLink } from "react-router";

const Nav = () => {
  const links = [
    { label: "Home", hash: "#home" },
    { label: "AboutMe", hash: "#aboutme" },
    { label: "Projects", hash: "#projects" },
  ];

  return (
    <nav className="nav">
      <div className="nav-logo">
        <svg width="30" height="37" viewBox="0 0 30 37" fill="none">
          <path d="M0 0 L10 37 L20 0 Z" fill="#000" />
          <path d="M10 0 L30 37 L20 0 Z" fill="#000" />
        </svg>
      </div>

      <ul className="nav-list">
        {links.map(({ label, hash }) => (
          <li key={label}>
            <NavLink to={hash} className={({ isActive }) => `nav-item ${isActive ? "nav-item--active" : ""}`}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
