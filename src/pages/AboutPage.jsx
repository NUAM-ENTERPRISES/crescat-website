import PageHero from "../components/common/PageHero";
import About from "../components/sections/About";
import CTABanner from "../components/sections/CTABanner";
import { siteContent } from "../data/siteContent";

const AboutPage = () => {
  const { aboutPage } = siteContent;

  return (
    <div className="overflow-x-clip">
      <PageHero title="About Us" subtitle={aboutPage.tagline} />
      <About />
      <CTABanner />
    </div>
  );
};

export default AboutPage;