import Hero from "./components/sections/Hero/HeroSection";
import Nav from "./components/Nav/Nav";
import PlanSection from "./components/sections/plans/PlanSection";
import WhoSection from "./components/sections/WhoWeAre/WhoSection";
import Support from "./components/sections/Support/SupportSection";
import Os from "./components/sections/OSs/OSSection";

export default function App() {
  return (
    <main className="">
      <Nav />
      <Hero />
      <PlanSection />
      <WhoSection />
      <Support />
      <Os />
    </main>
  );
}
