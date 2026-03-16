import { Metadata } from "next";
import HeroSection from "./components/home/hero";
import OfferStrip from './components/common/OfferStrip'
import FeaturedTrips from "./components/home/featured-trips";
import MarqueeStrip from "./components/home/marquee-strip";
import WhyNavaro from "./components/home/why-navaro";
import Testimonials from "./components/home/testimonials";
import CTABanner from "./components/home/cta-banner";

export const metadata: Metadata = {
    title: "Home | Navaro Travel",
};


export default function Home() {
  return (
    <main>
      {/* ---------------------Hero section Starts-----------------  */}
      <HeroSection />
      {/* ---------------------Hero section Ends-----------------  */}

      {/* ---------------------Hero section Starts-----------------  */}
      <OfferStrip />
      {/* ---------------------Hero section Ends-----------------  */}

      {/* ---------------------Hero section Starts-----------------  */}
      <FeaturedTrips />
      {/* ---------------------Hero section Ends-----------------  */}

      {/* ---------------------Hero section Starts-----------------  */}
      <MarqueeStrip />
      {/* ---------------------Hero section Ends-----------------  */}

      {/* ---------------------Hero section Starts-----------------  */}
      <WhyNavaro />
      {/* ---------------------Hero section Ends-----------------  */}

      {/* ---------------------Hero section Starts-----------------  */}
      <Testimonials />
      {/* ---------------------Hero section Ends-----------------  */}
      
      <CTABanner />

    </main>
  )
}
