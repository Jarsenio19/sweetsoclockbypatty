import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import NewsLetterSection from "../components/NewsLetterSection/NewsLetterSection";
import StorySection from "../components/StorySection/StorySection";

import { ourStoryData } from "../data/Data";

const OurStory = () => {
  return (
    <>
      <Header />

      <main>
        <Hero data={ourStoryData} />
        <StorySection />
        <NewsLetterSection />
      </main>

      <Footer />
    </>
  );
};

export default OurStory;