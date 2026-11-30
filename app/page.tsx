import About from "@/components/sections/about";
import Activity from "@/components/sections/activity";
import Contact from "@/components/sections/contact";
import Hero from "@/components/sections/hero";
import Marquee from "@/components/sections/marquee";
import Skills from "@/components/sections/skills";
import Work from "@/components/sections/work";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Work />
      <Activity />
      <Contact />
    </>
  );
}
