import React from "react";
import { fitImg } from "@/lib/img";
import { scrollToId } from "./uiHelpers";

export default function GlobalHeader() {
  const scrollToSection = (sectionId) => {
    scrollToId(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 bg-white" style={{ overflowX: 'hidden', maxWidth: '100vw' }}>
      <a href="#main-content" className="bb-skip-link">דלג לתוכן הראשי</a>
      <div className="max-w-screen-xl mx-auto px-5 md:px-10 flex items-center justify-between" style={{ paddingTop: "12px", paddingBottom: "12px" }}>
        
        {/* Logo - Right Side */}
        <div className="flex items-center">
          <svg role="img" aria-label="boombuy"
            viewBox="980 1205 4040 1190"
            className="w-[116px] h-[37px] md:w-[144px] md:h-[46px] block overflow-hidden"
            preserveAspectRatio="xMidYMid meet">
            <image width="6000" height="3375" preserveAspectRatio="xMidYMid meet"
              href={fitImg("https://media.base44.com/images/public/69e48538aaee477b09fc7b49/4cebf7412_15.png", 650, 366)} />
          </svg>
        </div>

        <nav />
      </div>
    </header>
  );
}