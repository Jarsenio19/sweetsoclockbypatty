
import { useNavigate } from "react-router";
import { CorporateGiftingData } from "../../data/Data";

import PrimaryButton from "../../common/PrimaryButton/PrimaryButton";
import "./CorporateGiftingSection.css";

const CorporateGiftingSection = () => {
  const navigate = useNavigate();

  return (
    <section className="corporate-gifting-section">
      <div className="corporate-gifting-container">

        {CorporateGiftingData.map((item) => (
          <article
            className={`corporate-gifting-card corporate-gifting-card--${item.type || "standard"}`}
            key={item.id}
          >

            {item.title && (
              <h2 className="corporate-gifting-title">
                {item.title}
              </h2>
            )}

            {item.image && (
              <div className="corporate-gifting-image">
                <img
                  src={item.image}
                  alt={item.imageAlt || ""}
                />
              </div>
            )}

            {item.description && (
              <p className="corporate-gifting-description">
                {item.description}
              </p>
            )}

            {item.buttonText && (
              <PrimaryButton
                text={item.buttonText}
                onClick={() => {
                  if (item.path) {
                    navigate(item.path);
                  }
                }}
              />
            )}

          </article>
        ))}

      </div>
    </section>
  );
};

export default CorporateGiftingSection;
