import PageHero from "../components/common/PageHero";
import Employers from "../components/sections/Employers";
import CTABanner from "../components/sections/CTABanner";
import { siteContent } from "../data/siteContent";

const EmployersPage = () => {
  const { employersPage } = siteContent;

  return (
    <div className="overflow-x-clip">
      <PageHero
        title={employersPage.heroTitle}
        subtitle={employersPage.heroEyebrow}
        image="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80"
      />
      <Employers />
      <CTABanner />
    </div>
  );
};

export default EmployersPage;