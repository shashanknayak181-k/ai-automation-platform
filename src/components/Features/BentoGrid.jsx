import React from "react";

const BentoGrid = () => {
  return (
    <section className="bento-grid">
      <div className="bento-item large">
        <span className="tag">AI Agents</span>

        <h3>Build powerful AI workflows visually</h3>

        <p>
          Design intelligent automation pipelines with drag-and-drop simplicity.
          Connect LLMs, APIs, databases and business tools without writing
          repetitive code.
        </p>
      </div>

      <div className="bento-item">
        <span className="metric">98%</span>

        <h4>Automation Accuracy</h4>

        <p>
          AI agents continuously learn and improve execution quality through
          adaptive workflows.
        </p>
      </div>

      <div className="bento-item">
        <span className="metric">24/7</span>

        <h4>Always Active</h4>

        <p>
          Execute workflows around the clock without downtime or manual
          supervision.
        </p>
      </div>

      <div className="bento-item wide">
        <h3>Everything Connected</h3>

        <p>
          Integrate CRMs, databases, cloud storage, email platforms and internal
          business systems into one intelligent automation platform.
        </p>

        <div className="integration-list">
          <span>OpenAI</span>
          <span>Gemini</span>
          <span>Slack</span>
          <span>Notion</span>
          <span>Google Drive</span>
          <span>Zapier</span>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;