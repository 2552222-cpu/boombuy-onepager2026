import React, { useEffect, useState } from "react";
import GlobalHeader from "../components/employees/GlobalHeader";
import HeroTransformation from "../components/employees/HeroTransformation";
import PlatformExplanation from "../components/employees/PlatformExplanation";
import OrganizationsTourFeature from "../components/employees/OrganizationsTourFeature";
import FeaturedOffersSlider from "../components/employees/FeaturedOffersSlider";
import ExperienceFilm from "../components/employees/ExperienceFilm";
import OperationSteps from "../components/employees/OperationSteps";
import Testimonials from "../components/employees/Testimonials";
import OrganizationFit from "../components/employees/OrganizationFit";
import WeeklyPilot from "../components/employees/WeeklyPilot";
import { WEEKLY_PILOT } from "../components/employees/homeContent";
import BookDemo from "../components/employees/BookDemo";
import GlobalFooter from "../components/employees/GlobalFooter";
import OfferPaths from "../components/employees/OfferPaths";
import FAQ from "../components/employees/FAQ";
import ProgramDetails from "../components/employees/ProgramDetails";
import { captureLeadSource } from "../lib/leadSource";
import { initLinkedIn } from "../lib/linkedin";
import PersistentCTA from "../components/employees/PersistentCTA";
import LogoRail from "../components/employees/LogoRail";
import AccessibilityWidget from "../components/employees/a11y/AccessibilityWidget";
import { pageBottomReserve } from "../components/employees/layoutTokens";
import { useLenis } from "@/hooks/useLenis";
import AboutContact from "@/components/employees/AboutContact";
import { scrollToId } from "../components/employees/uiHelpers";

export default function EmployeesLanding() {
  const [isMobile, setIsMobile] = useState(false);
  useLenis();
  useEffect(() => {
    captureLeadSource();
    initLinkedIn();
    const c = () => setIsMobile(window.innerWidth < 768);
    c();
    window.addEventListener("resize", c);
    return () => window.removeEventListener("resize", c);
  }, []);

  // Deep links can arrive before React mounts the target section.
  useEffect(() => {
    let cancelled = false;
    let frame;
    const followSectionLink = () => {
      const hash = window.location.hash;
      const targetId = hash === "#offers-slider" ? "benefits" : hash.slice(1);
      if (!["benefits", "organization-fit", "organizations-tour", "weekly-pilot", "pilot-request"].includes(targetId)) return;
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

  // After the hero, the fixed rail and CTA share the reserved bottom space.
  const bottomReserve = pageBottomReserve(isMobile);

  return (
    <div
      dir="rtl"
      style={{
        overflowX: "clip",
        maxWidth: "100vw",
        background: "#FBFAF8",
        paddingBottom: `calc(${bottomReserve}px + env(safe-area-inset-bottom))`,
      }}
    >
      <GlobalHeader />
      <main id="main-content" tabIndex={-1}>
      <HeroTransformation />
      <FeaturedOffersSlider />
      <ExperienceFilm />
      <PlatformExplanation />
      <OfferPaths />
      <OperationSteps />
      <Testimonials />
      <AboutContact />
      <ProgramDetails />
      <FAQ />
      <OrganizationsTourFeature />
      <WeeklyPilot content={WEEKLY_PILOT} requestHref="/?pilot=1#pilot-request" tourHref="/organizations-tour.html" />
      <OrganizationFit />
      <BookDemo />
      </main>
      <GlobalFooter />
      <PersistentCTA />
      <LogoRail />
      <AccessibilityWidget />
    </div>
  );
}
