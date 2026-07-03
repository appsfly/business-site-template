import { useEffect } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import FeatureSection from "./components/FeatureSection/FeatureSection";
import Listings from "./components/Listings/Listings";
import Footer from "./components/Footer/Footer";
import SiteSwitcher from "./components/SiteSwitcher/SiteSwitcher";
import { brand, features, theme } from "./data/content";

function App() {
  useEffect(() => {
    document.documentElement.style.setProperty("--color-accent", theme.accent);
    document.title = brand.name;
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        {features.map((feature, i) => (
          <FeatureSection key={feature.id} feature={feature} reversed={i % 2 === 1} />
        ))}
        <Listings />
      </main>
      <Footer />
      <SiteSwitcher />
    </>
  );
}

export default App;
