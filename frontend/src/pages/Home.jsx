import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Scanner from "../components/Scanner";
import HowItWorks from "../components/HowItWorks";
import Features from "../components/Features";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <section id="scanner">
        <Scanner />
      </section>

      <section id="how">
        <HowItWorks />
      </section>

      <section id="features">
        <Features />
      </section>
    </>
  );
  
}