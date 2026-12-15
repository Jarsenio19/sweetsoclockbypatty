import React from "react";
import "./EventSection.css";
import { EventSectionData } from "../../data/Data";

const EventSection = ({ pageType = "events" }) => {
  const data = EventSectionData[pageType];

  return (
    <section className="container event-section">

      {/* Banner */}
      <div
        className="event-section-banner"
        style={{
          backgroundImage: `url(${data.backgroundImage})`,
        }}
      >
        <div className="event-section-border"></div>
      </div>

      {/* Bottom Message */}
      <div className="event-section-message">
        <p>
          {data.message.before}
          <strong>{data.message.highlight}</strong>
          {data.message.after}
        </p>
      </div>

      {/* Free Shipping Announcement */}
      <div className="event-shipping">
        <div className="event-shipping-content">
          <p>
            <span className="event-shipping-icon">♧</span>
            {data.shippingMessage}
          </p>

          <small>{data.shippingNote}</small>
        </div>
      </div>

    </section>
  );
};

export default EventSection;