import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { features } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        {/* Off until real projects and client quotes exist; see `features` in lib/content.ts. */}
        {features.work && <Work />}
        <Services />
        <WhyUs />
        <Process />
        {features.testimonials && <Testimonials />}
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
