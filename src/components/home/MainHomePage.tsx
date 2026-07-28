import React from "react";
import { HeroSection, WelcomeSection, WhySection } from "@/components/home";
import HomeSketchSec from "./Home_Sec_03/HomeSketchSec";

type Props = {};

const MainHomePage = (props: Props) => {
  return (
    <main className=" text-slate-950">
      {/* Section 1: Hero hero section with product focus and search input */}
      <div className="">
        <HeroSection />
      </div>
      <div className="max-w-6xl space-y-6 md:space-y-14 px-6 sm:px-8 lg:px-10 mx-auto">
        {/* Section 2: Why DoBa feature cards */}
        <WhySection />
        {/* Section 3: Welcome statement with clean brand message */}

        <HomeSketchSec />
      </div>
    </main>
  );
};

export default MainHomePage;
