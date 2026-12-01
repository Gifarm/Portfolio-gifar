import About from "@/components/sections/about";
import Activity from "@/components/sections/activity";
import Contact from "@/components/sections/contact";
import Hero from "@/components/sections/hero";
import Sticker from "@/components/sticker";
import Work from "@/components/sections/work";

export default function Home() {
  return (
    <>
      <Hero />
      <Sticker />
      <Work />
      <About />
      <Activity />
      <Contact />
    </>
  );
}
