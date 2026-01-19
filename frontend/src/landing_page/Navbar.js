import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom fixed-top"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2 d-flex align-items-center">
        <Link className="navbar-brand" to="/">
          <img
            src="/media/logo.svg"
            alt="Logo"
            className="img-fluid"
            style={{ maxWidth: "100px", height: "auto" }}
          />
        </Link>
        <button
          className="navbar-toggler ms-auto"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
        
<ul className="navbar-nav mb-lg-0 ms-auto">
  <li className="nav-item">
    <Link className="nav-link active" aria-current="page" to="/signup">
      Signup
    </Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link active" to="/about">
      About
    </Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link active" to="/product">
      Product
    </Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link active" to="/pricing">
      Pricing
    </Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link active" to="/support">
      Support
    </Link>
  </li>
</ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;