import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}

        <div className="footer-brand">

          <h2>AIFlow</h2>

          <p>
            Build intelligent AI agents and automate your workflows with a
            modern no-code platform designed for teams of every size.
          </p>

        </div>

        {/* Product */}

        <div className="footer-links">

          <h4>Product</h4>

          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#">Documentation</a>

        </div>

        {/* Company */}

        <div className="footer-links">

          <h4>Company</h4>

          <a href="#">About</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>

        </div>

        {/* Newsletter */}

        <div className="footer-newsletter">

          <h4>Stay Updated</h4>

          <p>
            Receive product updates and AI automation news directly in your inbox.
          </p>

          <div className="newsletter-box">

            <input
              type="email"
              placeholder="Enter your email"
            />

            <button>
              Subscribe
            </button>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} AIFlow. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;