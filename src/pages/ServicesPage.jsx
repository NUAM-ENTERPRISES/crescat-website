import PageHero from "../components/common/PageHero";
import PremiumServices from "../components/sections/PremiumServices";
import CTABanner from "../components/sections/CTABanner";
import { siteContent } from "../data/siteContent";

const ServicesPage = () => {
  const { premiumServices } = siteContent;

  return (
    <div className="overflow-x-clip">
      <PageHero
        title={premiumServices.title}
        subtitle={premiumServices.eyebrow}
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80"
      />
      <PremiumServices />
      <CTABanner />
    </div>
  );
};

export default ServicesPage;