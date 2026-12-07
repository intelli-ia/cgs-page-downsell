import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Summary from "@/components/Summary";
import Footer from "@/components/Footer";
import StickyBuyBar from "@/components/StickyBuyBar";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <div id="hero-end-sentinel" />
        <Manifesto />
        <Summary />
      </main>
      <Footer />
      <StickyBuyBar />
    </>
  );
}
