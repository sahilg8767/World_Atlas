import { AnimatedPage } from "../components/UI/AnimatedPage";
import { HeroSection } from "../components/UI/HeroSection";
import { About } from "./About";

export const Home = () => {
  return (
    <AnimatedPage>
      <HeroSection />
      <About />
    </AnimatedPage>
  );
};