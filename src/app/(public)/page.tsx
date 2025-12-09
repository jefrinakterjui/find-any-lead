import AboutFounder from "@/components/modules/Home/AboutFounder";
import Booking from "@/components/modules/Home/Booking";
import Counters from "@/components/modules/Home/Counters";
import GrowthSection from "@/components/modules/Home/GrowthSection";
import Hero from "@/components/modules/Home/Hero";
import Offers from "@/components/modules/Home/Offers";
import Partners from "@/components/modules/Home/Partners";
import Services from "@/components/modules/Home/Services";
import WhiteLabel from "@/components/modules/Home/WhiteLabel";


export default function HomePage() {
  return (
    <div>
      <Hero />
      <div className="mt-[-100px]">
      <Counters/>
      </div>
      <Services/>
      <Partners/>
      <Offers/>
      <AboutFounder/>
      <Booking/>
      <WhiteLabel/>
      <GrowthSection/>
    </div>
  );
}
