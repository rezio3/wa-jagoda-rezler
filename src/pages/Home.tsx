import CtaSection from "../components/elements/CtaSection";
import About from "../components/home/About";
import ExperienceSection from "../components/home/ExperienceSection";
import OfferPreview from "../components/home/OfferPreview";
import { usePageTitle } from "../hooks/usePageTitle";

const Home = () => {
  usePageTitle();
  return (
    <>
      <About />
      <ExperienceSection />
      <OfferPreview />
      <CtaSection />
    </>
  );
};

export default Home;
