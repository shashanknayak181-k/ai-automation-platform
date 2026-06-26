import React from "react";
import "./testimonials.css";

import TestimonialCard from "./TestimonialCard";
import testimonials from "./testimonialData";

const Testimonials = () => {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">

        <div className="testimonials-header">
          <span className="section-tag">
            TESTIMONIALS
          </span>

          <h2>
            Trusted by Teams
            <br />
            Around the World
          </h2>

          <p>
            Thousands of businesses rely on our AI automation platform
            to streamline operations, reduce manual work, and accelerate growth.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;