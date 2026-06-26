import { useState } from "react";

const faqs = [
  {
    question: "What is an AI Automation Platform?",
    answer:
      "An AI Automation Platform allows you to build intelligent workflows that automate repetitive tasks using AI models, APIs, and business integrations.",
  },
  {
    question: "Can I integrate third-party applications?",
    answer:
      "Yes. The platform supports integration with popular services like Google Workspace, Slack, Notion, CRMs, databases, and custom REST APIs.",
  },
  {
    question: "Do I need coding knowledge?",
    answer:
      "No. Most workflows can be created using a visual drag-and-drop interface, while developers can extend functionality with custom code when needed.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. All workflows use encrypted communication and follow industry-standard security practices to protect your data.",
  },
];

const AccordionItem = ({ item, active, onToggle }) => (
  <div className={`accordion-item ${active ? "active" : ""}`}>
    <button className="accordion-header" onClick={onToggle}>
      <span>{item.question}</span>
      <span className="accordion-icon">{active ? "−" : "+"}</span>
    </button>

    <div className={`accordion-body ${active ? "show" : ""}`}>
      <p>{item.answer}</p>
    </div>
  </div>
);

const Accordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section className="faq-section">
      <div className="section-heading">
        <span className="section-tag">FAQ</span>

        <h2>Frequently Asked Questions</h2>

        <p>
          Everything you need to know before building your first AI-powered
          automation workflow.
        </p>
      </div>

      <div className="accordion">
        {faqs.map((item, index) => (
          <AccordionItem
            key={index}
            item={item}
            active={activeIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Accordion;