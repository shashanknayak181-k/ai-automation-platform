
import React from "react";
import "./cta.css";

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-glow"></div>

      <div className="cta-container">
        <span className="cta-tag">READY TO AUTOMATE?</span>

        <h2>
          Build AI Automations
          <br />
          That Work While You Sleep
        </h2>

        <p>
          Connect your apps, deploy AI agents, automate repetitive workflows,
          and scale your business with an intelligent automation platform.
        </p>

        <div className="cta-buttons">
          <button className="primary-btn">Get Started Free</button>

          <button className="secondary-btn">Book a Demo</button>
        </div>
      </div>
    </section>
  );
};

export default CTA;