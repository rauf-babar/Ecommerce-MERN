import React, { useEffect, useState } from "react";
import Background from "../component/Background";
import Hero from "../component/Hero";
import Product from "./Product";
import OurPolicy from "../component/OurPolicy";
import NewLetterBox from "../component/NewLetterBox";
import Footer from "../component/Footer";

function Home() {
  const heroData = [
    {
      text1: "Unleash Your Style",
      text2: "Step into the season with trendsetting designs and bold statements.",
      text3: "From classic cuts to edgy essentials, define your look today.",
    },
    {
      text1: "Quality Meets Comfort",
      text2: "Experience elevated basics designed for your everyday lifestyle.",
      text3: "Premium fabrics and timeless silhouettes built to move with you.",
    },
    {
      text1: "Stay Ahead",
      text2: "Discover the drop everyone's talking about — redefined fits & layers.",
      text3: "Own the moment with fashion that doesn't follow the crowd.",
    },
    {
      text1: "New Arrivals",
      text2: "Explore curated collections crafted for bold, modern expression.",
      text3: "Limited drops weekly — don't miss your next favorite piece.",
    },
  ];

  const [heroCount, setHeroCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((prev) => (prev + 1) % heroData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-x-hidden relative top-[40px]">
      <div className="w-screen min-h-screen md:h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] flex flex-col md:flex-row">
        <Hero heroData={heroData[heroCount]} heroCount={heroCount} setHeroCount={setHeroCount} />
        <Background heroCount={heroCount} />
      </div>
      <Product/>
      <OurPolicy/>
      <NewLetterBox/>
      <Footer/>
    </div>
  );
}

export default Home;


