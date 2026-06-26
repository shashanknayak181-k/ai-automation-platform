import React from "react";

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="testimonial-card">
      <div className="testimonial-stars">
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <span key={index}>★</span>
        ))}
      </div>

      <p className="testimonial-review">
        "{testimonial.review}"
      </p>

      <div className="testimonial-user">
        <div className="avatar">
          {testimonial.name.charAt(0)}
        </div>

        <div className="user-info">
          <h4>{testimonial.name}</h4>

          <p>
            {testimonial.role} • {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;