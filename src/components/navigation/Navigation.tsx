import { useState } from "react";
import { NavLink } from "react-router";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { navLinks } from "../../data/site";
import "./Navigation.scss";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <nav
      className="nav-bar"
      aria-label="Główna nawigacja"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <button
        type="button"
        className="nav-bar__toggle"
        aria-expanded={isOpen}
        aria-controls="main-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
        {isOpen ? "ZAMKNIJ" : "MENU"}
      </button>
      <ul
        id="main-menu"
        className={`nav-bar__list ${isOpen ? "nav-bar__list--open" : ""}`}
      >
        {navLinks.map(({ txt, link }) => (
          <li key={link}>
            <NavLink to={link} className="nav-link-item" onClick={close}>
              {txt}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
