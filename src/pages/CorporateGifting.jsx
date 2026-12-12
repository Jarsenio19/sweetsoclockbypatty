
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import CorporateGiftingSection from "../components/CorporateGiftingSection/CorporateGiftingSection";
import WhiteGloveForm from "../components/CorporateGiftingSection/WhiteGloveForm";
import NewsLetterSection from "../components/NewsLetterSection/NewsLetterSection";
import Footer from "../components/Footer/Footer";

import { CorporateData } from "../data/Data";

const CorporateGifting = () => {
  return (
    <>
      <Header />

      <main>
        <Hero data={CorporateData} />
        <CorporateGiftingSection />
        <WhiteGloveForm />
        <NewsLetterSection />
      </main>

      <Footer />
    </>
  );
};

export default CorporateGifting;
