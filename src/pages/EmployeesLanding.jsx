import React, { useEffect } from "react";
import GlobalHeader from "../components/employees/GlobalHeader";
import HeroTransformation, { WelfareFilm } from "../components/employees/HeroTransformation";
import PlatformExplanation from "../components/employees/PlatformExplanation";
import FeaturedOffersSlider from "../components/employees/FeaturedOffersSlider";
import CatalogWorlds from "../components/employees/CatalogWorlds";
import ExperienceFilm from "../components/employees/ExperienceFilm";
import OperationSteps from "../components/employees/OperationSteps";
import Testimonials from "../components/employees/Testimonials";
import GlobalFooter from "../components/employees/GlobalFooter";
import AccessibilityWidget from "../components/employees/a11y/AccessibilityWidget";
import OfferPaths from "../components/employees/OfferPaths";
import FAQ from "../components/employees/FAQ";
import ProgramDetails from "../components/employees/ProgramDetails";
import { captureLeadSource } from "../lib/leadSource";
import { initLinkedIn } from "../lib/linkedin";
import InlineLogoRail from "../components/employees/InlineLogoRail";
import { useLenis } from "@/hooks/useLenis";
import AboutContact from "@/components/employees/AboutContact";
import { scrollToId } from "../components/employees/uiHelpers";

export default function EmployeesLanding() {
  useLenis();
  useEffect(() => {
    captureLeadSource();
    initLinkedIn();
  }, []);

  // Deep links can arrive before React mounts the target section.
  useEffect(() => {
    let cancelled = false;
    let frame;
    const followSectionLink = () => {
      const hash = window.location.hash;
      const targetId = ["#offers-slider","#club-preview"].includes(hash) ? "benefits" : ["#organization-fit","#book-demo"].includes(hash) ? "about-contact" : hash.slice(1);
      if (!["benefits","about-contact","catalog-worlds"].includes(targetId)) return;
      cancelAnimationFrame(frame);
      Promise.resolve(document.fonts?.ready).then(() => {
        if (cancelled || window.location.hash !== hash) return;
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => {
            if (!cancelled && window.location.hash === hash) scrollToId(targetId);
          });
        });
      });
    };
    followSectionLink();
    window.addEventListener("hashchange", followSectionLink);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followSectionLink);
    };
  }, []);

  return (
    <div
      className="bb-onepager"
      id="onepager-start"
      tabIndex={-1}
      dir="rtl"
      style={{
        overflowX: "clip",
        maxWidth: "100vw",
        background: "#FBFAF8",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <GlobalHeader />
      <main id="main-content" tabIndex={-1}>
      <HeroTransformation />
      <CatalogWorlds />
      <FeaturedOffersSlider backTarget="onepager-start" />
      <WelfareFilm />
      <ExperienceFilm />
      <PlatformExplanation />
      <OfferPaths />
      <OperationSteps />
      <Testimonials />
      <InlineLogoRail />
      <AboutContact />
      <ProgramDetails />
      <FAQ />
      </main>
      <GlobalFooter backTarget="onepager-start" accessibilityControl={<AccessibilityWidget />} />
    </div>
  );
}
