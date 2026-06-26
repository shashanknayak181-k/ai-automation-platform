import React from "react";

const PricingCard = ({ plan, yearly }) => {
  return (
    <div className={`pricing-card ${plan.popular ? "popular" : ""}`}>
      {plan.popular && (
        <div className="popular-badge">
          Most Popular
        </div>
      )}

      <div className="pricing-header">
        <h3>{plan.name}</h3>

        <p>{plan.description}</p>

        <div className="price">
          <span className="currency">$</span>

          <span className="amount">
            {yearly ? plan.yearlyPrice : plan.monthlyPrice}
          </span>

          <span className="duration">
            {plan.monthlyPrice === 0
              ? ""
              : yearly
              ? "/year"
              : "/month"}
          </span>
        </div>
      </div>

      <ul className="feature-list">
        {plan.features.map((feature, index) => (
          <li key={index}>
            <span className="check">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <button className="pricing-btn">
        {plan.button}
      </button>
    </div>
  );
};

export default PricingCard;