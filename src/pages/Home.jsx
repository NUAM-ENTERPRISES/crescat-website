import Hero from "../components/sections/Hero";
import Industries from "../components/sections/Industries";
import HireTagline from "../components/sections/HireTagline";
import KeyServices from "../components/sections/KeyServices";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import CTABanner from "../components/sections/CTABanner";

const Home = () => {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <div className="h-14 sm:h-20 md:h-28" aria-hidden />
      <Industries />
      <HireTagline />
      <KeyServices showViewAll />
      <WhyChooseUs />
      <CTABanner />
    </div>
  );
};

export default Home;