import React from "react";
import { fitImg } from "@/lib/img";

export default function GlobalHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white" style={{ overflowX: 'hidden', maxWidth: '100vw' }}>
      <a href="#main-content" className="bb-skip-link">דלג לתוכן הראשי</a>
      <div className="max-w-screen-xl mx-auto px-5 md:px-10 flex items-center justify-between" style={{ paddingTop: "12px", paddingBottom: "12px" }}>
        
        {/* Logo - Right Side */}
        <div className="flex items-center">
          <img
            src={fitImg("https://media.base44.com/images/public/69e48538aaee477b09fc7b49/4cebf7412_15.png", 360, 120)}
            alt="boombuy"
            width={360}
            height={120}
            className="h-14 md:h-[4.75rem] w-auto object-contain"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://media.base44.com/images/public/69e48538aaee477b09fc7b49/4cebf7412_15.png"; }}
          />
        </div>

        <nav aria-label="ניווט באתר"><a href="/organizations-tour.html" className="text-sm font-bold text-violet-800 underline-offset-4 hover:underline">סיור במועדון</a></nav>
      </div>
    </header>
  );
}
