import Hero from "@/components/Hero";
import Summary from "@/components/Summary";
import Footer from "@/components/Footer";
import StickyBuyBar from "@/components/StickyBuyBar";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <div id="hero-end-sentinel" />
        <Summary />
      </main>
      <Footer />
      <StickyBuyBar />
    </>
  );
}
