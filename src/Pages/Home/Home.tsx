import Hero from "../../components/HomePage/Hero";
import SocialProof from "../../components/HomePage/SocialProof";
import Features from "../../components/HomePage/Features";
import Platform from "../../components/HomePage/Platform";
import Pricing from "../../components/HomePage/Pricing";
import FAQ from "../../components/HomePage/FAQ";
import CTA from "../../components/HomePage/CTA";

export default function Home() {
  return (
    <div>

      <Hero />

      <SocialProof />

      <Features />

      <Platform />

      {/* <Pricing /> */}

      {/* <FAQ /> */}

      <CTA />

    </div>
  );
}