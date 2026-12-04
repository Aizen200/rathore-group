"use client";
import { useEffect, useRef, useState } from "react";
import ScrollJourney from "./ScrollJourney";
import ClientMarquee from "./ClientMarquee";
import RevealText from "./RevealText";
import { projects } from "@/data/company";

// At a glance: the ongoing count comes from the project list, so it matches the Projects page.
const glance: { value: number; prefix?: string; suffix?: string; unit?: string; label: string }[] = [
  // Company total supplied by Rathore Group; it includes projects not listed on this site.
  { value: 3000, prefix: "₹", suffix: "+", unit: "Cr", label: "Value of projects executed" },
  { value: 1994, label: "Founded in Mumbai" },
  // Company totals supplied by Rathore Group.
  { value: 100, suffix: "+", label: "Institutional clients" },
  { value: 100, suffix: "+", label: "Team members" },
  { value: projects.filter((p) => p.status === "Ongoing").length, label: "Projects under way" },
];
import {
  AboutSection,
  CapabilitiesSection,
  ProjectShowcase,
  PresenceSection,
  StrengthsSection,
  LeadershipSection,
  ResponsibilitySection,
  FinalCTA,
  HomeScope,
  SectionLabel,
} from "./Sections";

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
      },
      { threshold: 0.3 },
    );
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <section
      className="stats-section"
      ref={ref}
      aria-label="Company at a glance"
    >
      <SectionLabel>At a glance</SectionLabel>
      <div className="impact-topline">
        <RevealText>Since 1994,<br /><span className="serif-accent">in numbers.</span></RevealText>
      </div>
      <div className="impact-facts">
        {glance.map((m, index) => (
          <div className={`impact-fact ${index === 0 ? "impact-fact-primary" : ""}`} key={m.label}>
            <div className="impact-fact-value">
              {m.prefix && <span className="impact-currency">{m.prefix}</span>}
              <Count target={m.value} visible={visible} year={m.value === 1994} />
              <span className="impact-suffix">{m.suffix}</span>
              {m.unit && <small>{m.unit}</small>}
            </div>
            <p>{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
function Count({
  target,
  visible,
  year,
}: {
  target: number;
  visible: boolean;
  year: boolean;
}) {
  const [n, setN] = useState(target);
  const number = useRef<HTMLSpanElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setOnScreen(entry.isIntersecting);
    }, { threshold: 0.4 });
    if (number.current) observer.observe(number.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (
      !visible || !onScreen ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    // A year counts up from 1900 (counting a year up from 0 reads oddly).
    const from = year ? 1900 : 0;
    setN(from);
    let frame = 0;
    const start = performance.now();
    function animate(now: number) {
      const t = Math.min((now - start) / 1400, 1);
      setN(Math.round(from + (target - from) * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [visible, onScreen, target, year]);
  return <span className="count-value" ref={number}>{year ? n : n.toLocaleString("en-IN")}</span>;
}
export default function Home() {
  return (
    <HomeScope>
      <ScrollJourney />
      <ClientMarquee />
      <div id="at-a-glance">
        <Stats />
      </div>
      <AboutSection />
      <ProjectShowcase />
      <CapabilitiesSection />
      <PresenceSection />
      <StrengthsSection />
      <LeadershipSection />
      <ResponsibilitySection />
      <FinalCTA />
    </HomeScope>
  );
}
