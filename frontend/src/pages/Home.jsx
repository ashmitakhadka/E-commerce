import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BestSeller } from "../components/bestseller";
import { Category } from "../components/category";
import { Footer } from "../components/footer";
import { Hero } from "../components/hero";
import { Navbar } from "../components/navbar";
import { WhyChooseUs } from "../components/whychooseus";

export const HomePage = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  return (
    <>
      <Navbar />
      <Hero />
      <Category />
      <BestSeller />
      <WhyChooseUs />
      <Footer />
    </>
  );
};
