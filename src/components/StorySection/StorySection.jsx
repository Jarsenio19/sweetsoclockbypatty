
import { storySectionData } from "../../data/Data";

import "./StorySection.css";

const StorySection = () => {
  return (
    <>
      {storySectionData.map((story, index) => (
        <section
          className={`story-section ${index % 2 !== 0 ? "reverse" : ""
            }`}
          key={story.id}
        >
          <div className="story-container">

            {/* CONTENT */}
            <div className="story-content">
              <span className="story-subtitle">
                {story.subtitle}
              </span>

              <h2>{story.title}</h2>

              <p>{story.description}</p>
            </div>

            {/* IMAGE */}
            <div className="story-image">
              <img
                src={story.image}
                alt={story.imageAlt}
              />
            </div>

          </div>
        </section>
      ))}
    </>
  );
};

export default StorySection;
