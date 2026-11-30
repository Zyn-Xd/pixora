import Experience from "@/components/Experience";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import LogoMarquee from "@/components/LogoMarquee";
import Benefits, { About } from "@/components/Benefits";
import Testimonial from "@/components/Testimonial";
import WorkServices from "@/components/WorkServices";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Experience />
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <HowItWorks />
        <LogoMarquee />
        <About />
        <Benefits />
        <Testimonial />
        <WorkServices />
        <Pricing />
        <LogoMarquee reverse />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
