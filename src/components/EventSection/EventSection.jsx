
import React from "react";
import "./EventSection.css";
import { EventSectionData } from "../../data/Data";

const EventSection = () => {
  return (
    <section className="container event-section">

      {/* Banner */}
      <div
        className="event-section-banner"
        style={{
          backgroundImage: `url(${EventSectionData.backgroundImage})`,
        }}
      >
        <div className="event-section-border"></div>
      </div>

      {/* Bottom Message */}
      <div className="event-section-message">
        <p>
          {EventSectionData.message.before}
          <strong>{EventSectionData.message.highlight}</strong>
          {EventSectionData.message.after}
        </p>
      </div>

      {/* Free Shipping Announcement */}
      <div className="event-shipping">
        <div className="event-shipping-content">
          <p>
            <span className="event-shipping-icon">♧</span>
            {EventSectionData.shippingMessage}
          </p>

          <small>{EventSectionData.shippingNote}</small>
        </div>
      </div>

    </section>
  );
};

export default EventSection;
