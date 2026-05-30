import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaBars,
  FaTimes,
  FaChevronDown
} from "react-icons/fa";

import MegaMenu from "./MegaMenu";

import "./Navbar.css";

function Navbar() {

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [megaOpen, setMegaOpen] =
    useState(false);

  return (
    <header className="navbar">

      <div className="container navbar-content">

        <Link
          to="/"
          className="logo"
        >
          <div className="logo-icon">
            Q
          </div>

          <span>
            Quantbit
          </span>
        </Link>

        <nav
          className={
            mobileOpen
              ? "nav-menu active"
              : "nav-menu"
          }
        >

          <Link to="/">
            Home
          </Link>

          <Link to="/features">
            Features
          </Link>

          <Link to="/applications">
            Applications
          </Link>

          <div
            className="nav-dropdown"
            onMouseEnter={() =>
              setMegaOpen(true)
            }
            onMouseLeave={() =>
              setMegaOpen(false)
            }
          >
            <span>
              Products
            </span>

            <FaChevronDown />

            <MegaMenu
              open={megaOpen}
            />
          </div>

          <Link
            to="/register"
            className="nav-btn"
          >
            Get Started
          </Link>

        </nav>

        <button
          className="mobile-toggle"
          onClick={() =>
            setMobileOpen(
              !mobileOpen
            )
          }
        >
          {mobileOpen
            ? <FaTimes />
            : <FaBars />}
        </button>

      </div>

    </header>
  );
}

export default Navbar;