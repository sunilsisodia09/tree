
import HeroSection from "@/components/Home/HeroSection";
import Gallery from "@/components/Home/Gallery";
import NewsEvents from "@/components/Home/NewsEvents";
import WelcomeSection from "@/components/Home/WelcomeSection";
import Achievements from "@/components/Home/Achievements";
import Reviews from "@/components/Home/Reviews";


import {
  CampusCTA,
} from "@/components/Home/HomeSections";

import "./home.css";

export default function HomePage() {
  return (
    <>
      <HeroSection />
     <WelcomeSection/>





       <Achievements/>
      <Gallery />
      <NewsEvents/>
      <Reviews/>
      <CampusCTA />
    </>
  );
}
