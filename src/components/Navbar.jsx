import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Student Management
      </div>

      <div className="nav-links">

        <NavLink to="/">
          Home
        </NavLink>

        <NavLink to="/students">
          Students
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>

      </div>

    </nav>
  );
}

