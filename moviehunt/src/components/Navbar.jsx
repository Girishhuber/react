import React from 'react';
import { NavLink } from 'react-router-dom'; // fixed: it's Link, not Links
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <div className="container-fluid">
        {/* Website name */}
        <NavLink className="navbar-brand fw-bold fs-3" to="/">
          MovieHunt
        </NavLink>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible menu */}
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink  className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/movies/popular">Popular</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/movies/top-rated">Top-rated</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/movies/upcoming">Upcoming</NavLink>
            </li>
          </ul>

          {/* Search */}
          <form className="d-flex">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search for movies.."
              aria-label="Search"
            />
            <button className="btn btn-light" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
