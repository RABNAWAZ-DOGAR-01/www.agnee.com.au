import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import AboutJainesh from "@/components/sections/AboutJainesh";
import Stats from "@/components/sections/Stats";
import WhoWeServe from "@/components/sections/WhoWeServe";
import Services from "@/components/sections/Services";
import SameDayAshes from "@/components/sections/SameDayAshes";
import Repatriation from "@/components/sections/Repatriation";
import Testimonials from "@/components/sections/Testimonials";
import Process from "@/components/sections/Process";
import FormsDownload from "@/components/sections/FormsDownload";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1">
        <Hero />
        <AboutJainesh />
        <Stats />
        <WhoWeServe />
        <Services />
        <SameDayAshes />
        <Repatriation />
        <Testimonials />
        <Process />
        <FormsDownload />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
