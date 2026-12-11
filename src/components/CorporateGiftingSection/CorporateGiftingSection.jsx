
import React from "react";
import { useNavigate } from "react-router";
import { corporateGiftingData } from "../../data/Data";

import PrimaryButton from "../../common//PrimaryButton/PrimaryButton";
import "./CorporateGiftingSection.css";

const CorporateGiftingSection = () => {
  const navigate = useNavigate();

  return (
    <section className="corporate-gifting-section">
      <div className="corporate-gifting-container">

        {corporateGiftingData.map((item) => (
          <article
            className={`corporate-gifting-card corporate-gifting-card--${item.type || "standard"}`}
            key={item.id}
          >
            {/* TITLE */}
            {item.title && (
              <h2 className="corporate-gifting-title">
                {item.title}
              </h2>
            )}

            {/* IMAGE */}
            {item.image && (
              <div className="corporate-gifting-image">
                <img
                  src={item.image}
                  alt={item.imageAlt || ""}
                />
              </div>
            )}

            {/* DESCRIPTION */}
            {item.description && (
              <p className="corporate-gifting-description">
                {item.description}
              </p>
            )}

            {/* REUSABLE PRIMARY BUTTON */}
            {item.buttonText && (
              <PrimaryButton
                text={item.buttonText}
                onClick={() => navigate(item.path)}
              />
            )}

          </article>
        ))}

      </div>
    </section>
  );
};

export default CorporateGiftingSection;
