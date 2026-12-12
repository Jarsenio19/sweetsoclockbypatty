
import "./Hero.css";
import PrimaryButton from "../../common/PrimaryButton/PrimaryButton";
import { heroData } from "../../data/Data";
import { useNavigate } from "react-router";

const Hero = ({ data = heroData, navigateTo }) => {
  const navigate = useNavigate();

  const handleShopClick = () => {
    if (navigateTo) {
      navigate(navigateTo);
    }
  };

  return (
    <section className="hero-container">
      {data.map((item) => (
        <div className="hero-content" key={item.id}>

          <div className="hero-image-wrapper">
            <img
              src={item.image}
              alt={item.alt}
              className="hero-image"
              onClick={navigateTo ? handleShopClick : undefined}
              role={navigateTo ? "link" : undefined}
              tabIndex={navigateTo ? 0 : undefined}
              onKeyDown={(e) => {
                if (
                  navigateTo &&
                  (e.key === "Enter" || e.key === " ")
                ) {
                  e.preventDefault();
                  handleShopClick();
                }
              }}
            />
          </div>

          <div className="hero-text">
            {item.subtitle && (
              <h4 className="fs-700">{item.subtitle}</h4>
            )}

            <h1 className="text-primary-400 fs-1000">
              {item.title}
            </h1>

            <p className="fs-700">
              {item.description}
            </p>

            {item.buttonText && (
              <PrimaryButton
                text={item.buttonText}
                onClick={handleShopClick}
              />
            )}
          </div>

          <div className="description-box"></div>

        </div>
      ))}
    </section>
  );
};

export default Hero;
