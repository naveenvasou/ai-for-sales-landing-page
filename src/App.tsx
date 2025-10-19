import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SocialProof } from "./components/SocialProof";
import { Problem } from "./components/Problem";
import { Products } from "./components/Products";
import { Pricing } from "./components/Pricing";
import { WhyUs } from "./components/WhyUs";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SocialProof />
      <Problem />
      <Products />
      {/* <Pricing /> */}
      <WhyUs />
      <FinalCTA />
      <Footer />
    </div>
  );
}
