import { useState } from "react";
import "./pricing.css";

import PricingCard from "./PricingCard";
import pricingPlans from "./pricingData";

const Pricing = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-container">

        <div className="pricing-header-section">
          <span className="pricing-tag">PRICING</span>

          <h2>Simple Pricing for Every Team</h2>

          <p>
            Start free and upgrade whenever your business grows.
            Choose the plan that best fits your automation needs.
          </p>
        </div>

        <div className="pricing-toggle">

          <span className={!yearly ? "active" : ""}>
            Monthly
          </span>

          <button
            className={`toggle ${yearly ? "yearly" : ""}`}
            onClick={() => setYearly(!yearly)}
          >
            <div className="toggle-circle"></div>
          </button>

          <span className={yearly ? "active" : ""}>
            Yearly
          </span>

        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              yearly={yearly}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;