"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    let frame = 0;
    const registered = new WeakSet<Element>();
    const revealTargets = new Set<Element>();
    const visibleSections = new Set<HTMLElement>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle("is-in-view", entry.isIntersecting);
        entry.target.classList.toggle("revealed", entry.isIntersecting);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    const sectionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleSections.add(entry.target as HTMLElement);
        else visibleSections.delete(entry.target as HTMLElement);
      }
      schedule();
    });
    let bar = document.querySelector<HTMLElement>(".scroll-progress");
    if (!bar) { bar = document.createElement("div"); bar.className = "scroll-progress"; document.body.appendChild(bar); }
    let barShown = getComputedStyle(bar).display !== "none";
    let activeBtn: HTMLElement | null = null;
    const onPointer = (e: PointerEvent) => {
      const btn = (e.target as Element | null)?.closest?.<HTMLElement>(".button, .hdr-cta") ?? null;
      if (activeBtn && activeBtn !== btn) {
        activeBtn.style.removeProperty("--mx");
        activeBtn.style.removeProperty("--my");
      }
      activeBtn = btn;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--mx", `${(e.clientX - r.left - r.width / 2) * 0.25}px`);
      btn.style.setProperty("--my", `${(e.clientY - r.top - r.height / 2) * 0.35}px`);
    };
    addEventListener("pointermove", onPointer, { passive: true });
    function update() {
      frame = 0;
      if (barShown) {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar!.style.setProperty("--page-progress", String(max > 0 ? scrollY / max : 0));
      }
      for (const section of visibleSections) {
        const rect = section.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
        section.style.setProperty("--section-progress", String(progress));
      }
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    const onResize = () => { barShown = getComputedStyle(bar!).display !== "none"; schedule(); };
    function register() {
      const journey = document.querySelector(".scroll-journey");
      if (journey && !registered.has(journey)) {
        registered.add(journey);
        revealTargets.add(journey);
        observer.observe(journey);
      }
      document.querySelectorAll<HTMLElement>("main section:not(.scroll-journey), .footer").forEach(section => {
        if (!registered.has(section)) { registered.add(section); sectionObserver.observe(section); }
      });
      const selectors = [
        ".impact-topline", ".impact-primary", ".impact-fact", ".impact-caption", ".text-reveal", ".footer-top", ".footer-grid > div", ".footer-bottom", ".section-label", ".stats-heading", ".stat", ".page-heading > .container > p",
        "section:not(.scroll-journey) p", ".vision-mission > div", ".strengths-grid > article",
        ".group-companies > div", ".client-logos > div", ".certificate-card", ".responsibility-values > div",
        ".project-meta", ".project-card-bottom", ".leader-role", ".capability-tabs > button",
        ".expertise-tab", ".expertise-detail-top", ".expertise-detail > ul", ".expertise-link",
        ".fleet-index > button", ".fleet-eyebrow",
        ".about-image", ".story-photo", ".story-legacy", ".project-image", ".capability-visual", ".leader-portrait", ".equipment-photo", ".expertise-photo", ".fleet-photo",
      ];
      document.querySelectorAll<HTMLElement>(selectors.join(",")).forEach((element) => {
        if (registered.has(element) || element.closest("dialog, .scroll-journey")) return;
        registered.add(element);
        revealTargets.add(element);
        if (!element.classList.contains("text-reveal")) {
          element.classList.add(element.matches(".about-image, .story-photo, .project-image, .capability-visual, .leader-portrait, .equipment-photo, .expertise-photo, .fleet-photo") ? "media-reveal" : "motion-block");
          const siblings = element.parentElement ? [...element.parentElement.children] : [];
          element.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(element), 4) * 65}ms`);
        }
        observer.observe(element);
      });
    }
    register();
    document.body.classList.add("motion-enabled");
    let registerFrame = 0;
    const mutations = new MutationObserver((records) => {
      const hasRelevantMutation = records.some(r => {
        if ((r.target as Element).closest?.(".scroll-journey")) return false;
        for (const n of r.addedNodes) if (n.nodeType === 1) return true;
        for (const n of r.removedNodes) if (n.nodeType === 1) return true;
        return false;
      });
      if (!hasRelevantMutation || registerFrame) return;
      registerFrame = requestAnimationFrame(() => {
        registerFrame = 0;
        for (const element of revealTargets) {
          if (element.isConnected) continue;
          observer.unobserve(element);
          revealTargets.delete(element);
          registered.delete(element);
        }
        register();
      });
    });
    mutations.observe(document.querySelector("main")!, { childList: true, subtree: true });
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", onResize, { passive: true });
    const reduce = () => { if (preference.matches) document.body.classList.remove("motion-enabled"); };
    preference.addEventListener("change", reduce);
    return () => {
      observer.disconnect(); sectionObserver.disconnect(); mutations.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(registerFrame);
      removeEventListener("scroll", schedule); removeEventListener("resize", onResize);
      removeEventListener("pointermove", onPointer);
      preference.removeEventListener("change", reduce);
      document.body.classList.remove("motion-enabled");
    };
  }, [pathname]);
  return null;
}
