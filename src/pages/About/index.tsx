import WhySection from "../about-us/components/why-section";
import About from "../home/components/about";
import Hero from "../home/components/hero";
import Highlights from "../home/components/highlights";
import SharingBriefs from "../home/components/sharingBriefs";
import Testimonials from "../home/components/testimonials";
import QuickServicesSection from "./components/QuickServicesSection";
import SEO from "../../components/widgets/seo";

export default () => {
  return (
    <>
      <SEO
        title="Gigs x Geeks — Let's Find Legal Solutions"
        description="Gigs x Geeks — Let's find Legal solutions. Where there is a right, there is a remedy. Connect with vetted Nigerian lawyers and manage your case progress seamlessly on HybridLP."
        canonical="https://hybridlp.com/"
        ogImage="https://hybridlp.com/og-image.png"
        ogImageAlt="HybridLP Hero Preview — Gigs x Geeks: Let's find Legal solutions"
      />
      <Hero />
      <main className="flex flex-col py-0 lg:px-32- bg-inherit text-white">
        <WhySection />
        <About />
        <SharingBriefs />
        <QuickServicesSection />
        <Highlights />
        <Testimonials />
      </main>
    </>
  );
};
