import React from "react";
import FeatureCard from "./FeatureCard";
import BentoGrid from "./BentoGrid";
import Accordion from "./Accordion";
import "./features.css";

import features from "./featureData";

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        {/* Section Header */}
        <div className="section-heading">
          <span className="section-tag">FEATURES</span>

          <h2>
            Everything you need to build
            <br />
            AI-Powered Automation
          </h2>

          <p>
            Create intelligent workflows, deploy AI agents, automate repetitive
            business processes, and gain actionable insights—all from one
            unified platform.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="features-grid">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}
        </div>

        {/* Bento Grid */}
        <BentoGrid />

        {/* FAQ */}
        <Accordion />
      </div>
    </section>
  );
};

export default Features;