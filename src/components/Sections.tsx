"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import PresenceMap from "./PresenceMap";
import ProjectTile, { sectorImages } from "./ProjectTile";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ArrowDown,
  Plus,
  Minus,
  MapPin,
  Building2,
  Route,
  Waves,
  Recycle,
  X,
  Check,
  ShieldCheck,
  Construction,
  Users,
  TrendingUp,
  ExternalLink,
} from "lucide-react";
import CredentialsGallery from "./CredentialsGallery";
import RevealText from "./RevealText";
import {
  company,
  capabilities,
  projects,
  leadership,
  equipment,
  groupCompanies,
  registrations,
  type Project,
} from "@/data/company";
/** True inside <HomeScope>: home-only eyebrows and the compact homepage layout. */
const HomeContext = createContext(false);
export const useIsHome = () => useContext(HomeContext);
export function HomeScope({ children }: { children: React.ReactNode }) {
  return (
    <HomeContext.Provider value>
      <div className="home-page">{children}</div>
    </HomeContext.Provider>
  );
}
/** Small eyebrow above a section heading, on every page (styled in site-consistency.css). */
export function SectionLabel({
  children,
  number,
}: {
  children: React.ReactNode;
  number?: string;
}) {
  void number;
  return (
    <p className="home-eyebrow">
      <i aria-hidden="true" />
      {children}
    </p>
  );
}
export function AboutSection({ full = false }: { full?: boolean }) {
  return (
    <>
    <section className="about-section story-section section-pad" id="about">
      <div className="container">
        <SectionLabel>Who we are</SectionLabel>
        <div className="story-head home-head">
          <div className="story-title">
            <RevealText as="h2">
              Mumbai since 1994,
              <br />
              <span className="story-gold">building in nine states and UTs.</span>
            </RevealText>
          </div>
          <div className="story-intro">
            {full && (
              <p className="story-lead">
                Civil, mechanical and electrical works for public clients.
              </p>
            )}
            <p>
              Established in 1994 and headquartered in Mumbai, R & B Infra
              Project Limited delivers civil, mechanical and electrical
              engineering works across India. From the roads that connect us to
              the water systems that sustain us, our work is part of everyday
              life.
            </p>
            {!full && (
              <Link href="/about/" className="story-link">
                Get to know Rathore Group
                <span>
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            )}
          </div>
        </div>

        {full ? (
          <div className="about-diptych">
            <figure>
              <img
                src="/images/projects/sirohi-medical-college.webp"
                alt="Medical College at Sirohi, Rajasthan"
                loading="lazy" decoding="async"
                width="800"
                height="365"
              />
              <figcaption>
                <span>Buildings</span>
                Medical College, Sirohi, Rajasthan
              </figcaption>
            </figure>
            <figure>
              <img
                src="/images/projects/pangong-road.webp"
                alt="Lukung-Chartse road in Ladakh"
                loading="lazy" decoding="async"
                width="640"
                height="286"
              />
              <figcaption>
                <span>Roads</span>
                Lukung-Chartse road, Ladakh
              </figcaption>
            </figure>
          </div>
        ) : (
          <div className="story-compact">
            <figure className="story-photo story-compact-photo">
              <img
                src="/images/projects/sirohi-medical-college.webp"
                alt="Medical College at Sirohi, photograph from the 2026 corporate profile"
                loading="lazy" decoding="async"
                width="800"
                height="365"
              />
              <figcaption>
                <span>FEATURED PROJECT</span>
                <strong>Medical College, Sirohi</strong>
              </figcaption>
            </figure>
            <div className="story-compact-panel">
            <article className="story-compact-card">
              <span className="story-vm-label">Our vision</span>
              <h3>
                A group across construction,
                <br />waste and drainage.
              </h3>
              <p>
                To become a preeminent Indian conglomerate across
                infrastructure, civil construction, solid waste management,
                storm water drainage and related sectors.
              </p>
            </article>
            <article className="story-compact-card">
              <span className="story-vm-label">Our mission</span>
              <h3>
                Deliver well, work efficiently
                <br />
                and grow beyond India.
              </h3>
              <p>
                To deliver quality services, maintain efficiency and establish
                a strong presence across the globe.
              </p>
            </article>
            </div>
          </div>
        )}
      </div>
    </section>
    {full && (
      <>
        <section className="about-vm section-pad" aria-label="Vision and mission">
          <div className="container">
            <SectionLabel>Our purpose</SectionLabel>
            <div className="about-vm-grid">
              <article>
                <span className="story-vm-label">Our vision</span>
                <h3>A group across construction,<span className="rt-br"> </span><span className="serif-accent">waste and drainage.</span></h3>
                <p>
                  To become a preeminent Indian conglomerate across infrastructure,
                  civil construction, solid waste management, storm water drainage
                  and related sectors.
                </p>
              </article>
              <article>
                <span className="story-vm-label">Our mission</span>
                <h3>Deliver well, work efficiently<span className="rt-br"> </span><span className="serif-accent">and grow beyond India.</span></h3>
                <p>
                  To deliver quality services, maintain efficiency and establish a
                  strong presence across the globe.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="about-journey section-pad" aria-labelledby="journey-heading">
          <div className="container">
            <SectionLabel>Our journey</SectionLabel>
            <RevealText as="h2" id="journey-heading">
              From a proprietorship
              <br />
              <span className="serif-accent">to six group companies.</span>
            </RevealText>
            <ol className="about-timeline">
              {[
                { year: "1994", text: "The journey begins as a proprietorship." },
                { year: "2018", text: "Sewage treatment infrastructure at Mount Abu." },
                { year: "2021", text: "Two-lane roads and bridges in Jammu & Kashmir." },
                { year: "2024", text: "Mother and child specialty hospital construction." },
                { year: "2026", text: "Diversification into waste-to-energy, biogas and biomining." },
              ].map((m) => (
                <li key={m.year}>
                  <strong>{m.year}</strong>
                  <span>{m.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </>
    )}
    </>
  );
}

const capabilityProjects = [
  { image: "/images/projects/kanjurmarg-hospital.webp", title: "Mother and Child Hospital", location: "Kanjurmarg, Mumbai", focus: "Spaces for communities" },
  { image: "/images/projects/pangong-road.webp", title: "Lukung-Chartse Road", location: "Ladakh", focus: "Connections that matter" },
  { image: "/images/projects/parbhani-water-supply-cropped.webp", title: "Parbhani Water Supply Scheme", location: "Parbhani, Maharashtra", focus: "Systems that sustain life" },
  { image: "/images/projects/badlapur-waste-plant.webp", title: "Badlapur Waste Plant", location: "Badlapur, Maharashtra", focus: "Resources reimagined" },
];

/**
 * Homepage "What we build" card: photo front, details back.
 * Fine pointers flip on hover or focus (CSS); touch flips on tap via .is-flipped.
 * Escape sets .is-dismissed, which overrides the hover/focus flip until the pointer
 * and focus have left the card. The parent keeps only one card flipped at a time.
 */
function FlipCard({
  item,
  project,
  flipped,
  onToggle,
}: {
  item: (typeof capabilities)[number];
  project: (typeof capabilityProjects)[number];
  flipped: boolean;
  onToggle: (open: boolean) => void;
}) {
  const [dismissed, setDismissed] = useState(false);
  const front = useRef<HTMLButtonElement>(null);
  const setFlipped = (next: boolean | ((f: boolean) => boolean)) =>
    onToggle(typeof next === "function" ? next(flipped) : next);
  return (
    <li
      className={`flip-card${flipped ? " is-flipped" : ""}${dismissed ? " is-dismissed" : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setFlipped(false);
          setDismissed(true);
          front.current?.focus();
        }
      }}
      onMouseLeave={() => setDismissed(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDismissed(false);
      }}
    >
      <div className="flip-card-inner">
        <div className="flip-face flip-front">
          <img src={project.image} alt="" loading="lazy" decoding="async" width="1000" height="850" />
          <button
            ref={front}
            type="button"
            className="flip-trigger"
            aria-expanded={flipped}
            aria-label={`${item.title}, show details`}
            onClick={() => setFlipped((f) => !f)}
          />
          <span className="flip-number" aria-hidden="true">{item.number}</span>
          <div className="flip-front-text" aria-hidden="true">
            <h3>{item.title}</h3>
            <span className="flip-hint">Tap for details</span>
          </div>
        </div>
        <div
          className="flip-face flip-back"
          onClick={(e) => {
            if (!(e.target as HTMLElement).closest("a")) setFlipped(false);
          }}
        >
          <p className="flip-back-eyebrow">{item.number} / {item.title}</p>
          <dl>
            <div className="flip-row flip-row--stack">
              <dt>Overview:</dt>
              <dd>{item.description}</dd>
            </div>
            <div className="flip-row flip-row--stack">
              <dt>Includes:</dt>
              <dd>
                <ul>{item.items.map((entry) => <li key={entry}>{entry}</li>)}</ul>
              </dd>
            </div>
            <div className="flip-row">
              <dt>Project:</dt>
              <dd>{project.title}</dd>
            </div>
            <div className="flip-row">
              <dt>Location:</dt>
              <dd>{project.location}</dd>
            </div>
          </dl>
          <Link href={`/capabilities/#${item.id}`} className="flip-link">
            Explore {item.title.toLowerCase()}
          </Link>
        </div>
      </div>
    </li>
  );
}

export function CapabilitiesSection({ full = false }: { full?: boolean }) {
  const [active, setActive] = useState(0);
  const [openCard, setOpenCard] = useState<number | null>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const icons = [Building2, Route, Waves, Recycle];

  // Activate whichever step crosses the middle band of the viewport.
  useEffect(() => {
    const steps = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    if (!steps.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const goTo = (i: number) => {
    setActive(i);
    stepRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      className="capabilities-section expertise-section section-pad"
      id="capabilities"
      aria-labelledby={full ? undefined : "expertise-heading"}
      aria-label={full ? "Our capabilities" : undefined}
    >
      <div className="container">
        {/* On /capabilities/ the page title band is the heading; no second title here */}
        {!full && (
          <>
            <SectionLabel number="02 / THE EXPERTISE">WHAT WE BUILD</SectionLabel>
            <div className="expertise-heading home-head">
              <RevealText as="h2" id="expertise-heading">
                From hospitals<br />
                <span className="serif-accent">to waste plants.</span>
              </RevealText>
              <p className="home-head-text">
                Roads make up 23 of the 51 projects on this site, water 11 and buildings 9.
                Each card shows one of our projects.
              </p>
            </div>
          </>
        )}

        {!full && (
          <ul className="flip-grid" aria-label="What we build">
            {capabilities.map((item, i) => (
              <FlipCard
                key={item.id}
                item={item}
                project={capabilityProjects[i]}
                flipped={openCard === i}
                onToggle={(open) => setOpenCard(open ? i : null)}
              />
            ))}
          </ul>
        )}
        {full && (
        <div className="expertise-process">
          <div className="expertise-media" aria-hidden="true">
            {capabilityProjects.map((project, i) => (
              <figure key={project.image} className={`expertise-media-frame${active === i ? " is-active" : ""}`}>
                <img src={project.image} alt="" loading="lazy" decoding="async" width="1000" height="850" />
                <figcaption>
                  <strong>{project.title}</strong>
                  <span><MapPin size={14} />{project.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <ol className="expertise-steps" aria-label="Infrastructure capabilities">
            {capabilities.map((item, i) => {
              const Icon = icons[i];
              const project = capabilityProjects[i];
              const isActive = active === i;
              return (
                <li
                  key={item.id}
                  id={item.id}
                  ref={(el) => { stepRefs.current[i] = el; }}
                  data-index={i}
                  className={`expertise-step${isActive ? " is-active" : ""}${i < active ? " is-past" : ""}`}
                >
                  <div className="expertise-rail">
                    <button
                      type="button"
                      className="expertise-node"
                      onClick={() => goTo(i)}
                      aria-label={`Show ${item.title}`}
                      aria-current={isActive ? "step" : undefined}
                    >
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                  <article className="expertise-card">
                    <figure className="expertise-card-media">
                      <img src={project.image} alt={`${project.title}, ${project.location}`} loading="lazy" decoding="async" width="1000" height="850" />
                    </figure>
                    <span className="expertise-card-number">{item.number}</span>
                    <h3>{item.title}</h3>
                    <p className="expertise-card-subtitle">{item.subtitle}</p>
                    <p>{item.description}</p>
                    <ul>
                      {item.items.map((entry) => <li key={entry}><span aria-hidden="true" />{entry}</li>)}
                    </ul>
                    <Link
                      href={full ? "/contact/" : `/capabilities/#${item.id}`}
                      className="expertise-link"
                    >
                      {full ? "Discuss a project" : "Explore this capability"}
                      <span><ArrowUpRight size={18} aria-hidden="true" /></span>
                    </Link>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
        )}
      </div>
    </section>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (project) dialog.current?.showModal();
    else dialog.current?.close();
  }, [project]);
  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      {project && (
        <div className="project-dialog-inner">
          <button
            onClick={onClose}
            className="dialog-close"
            aria-label="Close project details"
          >
            <X />
          </button>
          <div className="project-dialog-image">
            <img
              src={
                project.image?.replace(".jpg", ".webp") ||
                sectorImages[project.category]
              }
              alt={
                project.image
                  ? project.title
                  : `${project.category} sector illustration; not a photograph of this project`
              }
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="project-dialog-copy">
            <span className="eyebrow">
              {project.status} / {project.category}
            </span>
            <RevealText as="h2" id="project-dialog-title">{project.title}</RevealText>
            <p>
              <MapPin size={15} />
              {project.location}
            </p>
            {(project.client || project.year) && (
              <p className="project-client">
                {project.client}
                {project.client && project.year && " · "}
                {project.year && `Completed ${project.year}`}
              </p>
            )}
            <p>{project.description}</p>
            {project.value && (
              <div className="project-value">
                <strong>
                  ₹{project.value}
                  <small> Cr</small>
                </strong>
                <span>DOCUMENTED PROJECT VALUE</span>
              </div>
            )}
            <Link
              href={`/projects/${project.slug}/`}
              className="button button-gold"
            >
              View project page <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
function scrollProjectTrack(element: HTMLDivElement, direction: number, from: number) {
  const cards = [...element.querySelectorAll<HTMLElement>(".project-card")];
  const first = cards[0];
  if (!first) return 0;
  const positions = cards.map((card) => card.offsetLeft - first.offsetLeft);
  const destination = direction > 0
    ? positions.find((position) => position > from + 2)
    : positions.reverse().find((position) => position < from - 2);
  const target = Math.max(0, Math.min(
    element.scrollWidth - element.clientWidth,
    destination ?? (direction > 0 ? element.scrollWidth : 0),
  ));
  element.scrollTo({
    left: target,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
  return target;
}

export function ProjectShowcase({ full = false }: { full?: boolean }) {
  const [status, setStatus] = useState<"Completed" | "Ongoing">("Completed");
  const [category, setCategory] = useState("All sectors");
  const [selected, setSelected] = useState<Project | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const navigationTarget = useRef<number | null>(null);
  useEffect(() => {
    const element = track.current;
    if (full || !element) return;
    let frame = 0;
    let pendingLeft: number | null = null;
    let maxScroll = Math.max(0, element.scrollWidth - element.clientWidth);
    let drag: { id: number; x: number; left: number } | null = null;

    function flushScroll() {
      frame = 0;
      if (pendingLeft === null) return;
      element!.scrollTo({ left: pendingLeft, behavior: "instant" });
      pendingLeft = null;
    }
    function scheduleScroll(left: number) {
      pendingLeft = Math.max(0, Math.min(maxScroll, left));
      if (!frame) frame = requestAnimationFrame(flushScroll);
    }
    const resize = new ResizeObserver(() => {
      maxScroll = Math.max(0, element.scrollWidth - element.clientWidth);
    });
    resize.observe(element);

    const resetNavigation = () => { navigationTarget.current = null; };
    function pointerDown(event: PointerEvent) {
      resetNavigation();
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragged.current = false;
      drag = { id: event.pointerId, x: event.clientX, left: element!.scrollLeft };
    }
    function pointerMove(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      const distance = event.clientX - drag.x;
      if (!dragged.current && Math.abs(distance) < 6) return;
      if (!dragged.current) {
        dragged.current = true;
        element!.setPointerCapture(event.pointerId);
        element!.classList.add("is-dragging");
      }
      event.preventDefault();
      scheduleScroll(drag.left - distance);
    }
    function pointerEnd(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      drag = null;
      cancelAnimationFrame(frame);
      flushScroll();
      element!.classList.remove("is-dragging");
      if (element!.hasPointerCapture(event.pointerId)) element!.releasePointerCapture(event.pointerId);
    }
    const preventImageDrag = (event: DragEvent) => event.preventDefault();
    element.addEventListener("wheel", resetNavigation, { passive: true });
    element.addEventListener("touchstart", resetNavigation, { passive: true });
    element.addEventListener("keydown", resetNavigation);
    element.addEventListener("scrollend", resetNavigation);
    element.addEventListener("pointerdown", pointerDown);
    element.addEventListener("pointermove", pointerMove);
    element.addEventListener("pointerup", pointerEnd);
    element.addEventListener("pointercancel", pointerEnd);
    element.addEventListener("lostpointercapture", pointerEnd);
    element.addEventListener("dragstart", preventImageDrag);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      element.classList.remove("is-dragging");
      resetNavigation();
      element.removeEventListener("wheel", resetNavigation);
      element.removeEventListener("touchstart", resetNavigation);
      element.removeEventListener("keydown", resetNavigation);
      element.removeEventListener("scrollend", resetNavigation);
      element.removeEventListener("pointerdown", pointerDown);
      element.removeEventListener("pointermove", pointerMove);
      element.removeEventListener("pointerup", pointerEnd);
      element.removeEventListener("pointercancel", pointerEnd);
      element.removeEventListener("lostpointercapture", pointerEnd);
      element.removeEventListener("dragstart", preventImageDrag);
    };
  }, [full, status]);
  // Projects page: the nav dropdown opens a tab via #completed / #ongoing.
  useEffect(() => {
    if (!full) return;
    const pick = (value: string) => {
      const s = value.replace("#", "").toLowerCase();
      if (s !== "completed" && s !== "ongoing") return;
      setStatus(s === "ongoing" ? "Ongoing" : "Completed");
      requestAnimationFrame(() =>
        document.getElementById("projects")?.scrollIntoView({ block: "start" }),
      );
    };
    // Back from a project page: restore the tab and sector kept in the address.
    const query = new URLSearchParams(location.search);
    const qs = query.get("status");
    if (qs === "completed" || qs === "ongoing") setStatus(qs === "ongoing" ? "Ongoing" : "Completed");
    const qc = query.get("sector");
    if (qc && projects.some((p) => p.category === qc)) setCategory(qc);
    pick(location.hash);
    const fromHash = () => pick(location.hash);
    const fromNav = (e: Event) => pick((e as CustomEvent<string>).detail);
    addEventListener("hashchange", fromHash);
    addEventListener("project-status", fromNav);
    return () => {
      removeEventListener("hashchange", fromHash);
      removeEventListener("project-status", fromNav);
    };
  }, [full]);
  const filtered = projects.filter(
    (p) =>
      p.status === status &&
      (category === "All sectors" || p.category === category),
  );
  /** Projects page: keep the tab and sector in the address so Back returns to the same list. */
  function keepInUrl(s: string, c: string) {
    if (!full) return;
    const query = new URLSearchParams();
    if (s !== "Completed") query.set("status", s.toLowerCase());
    if (c !== "All sectors") query.set("sector", c);
    const q = query.toString();
    history.replaceState(history.state, "", location.pathname + (q ? `?${q}` : ""));
  }
  function changeStatus(s: "Completed" | "Ongoing") {
    setStatus(s);
    setCategory("All sectors");
    keepInUrl(s, "All sectors");
    track.current?.scrollTo({ left: 0, behavior: "instant" });
  }
  // Homepage: the rail drifts at a constant speed and loops (the cards are rendered twice).
  // It pauses on hover, focus, touch and drag, and for a moment after the arrows are used.
  const autoHold = useRef(0);
  useEffect(() => {
    const el = track.current;
    if (full || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const SPEED = 38; // px per second
    let raf = 0;
    let last = performance.now();
    let hovering = false;
    let visible = false;
    let pos = el.scrollLeft;
    let cachedLoopW = 0;
    const measureLoop = () => {
      const cards = el.querySelectorAll<HTMLElement>(":scope > .project-card");
      const half = cards.length / 2;
      cachedLoopW = half >= 1 ? cards[half].offsetLeft - cards[0].offsetLeft : 0;
    };
    const isActive = () =>
      visible && !hovering && !document.hidden && !el.classList.contains("is-dragging");
    const start = () => {
      if (raf || !isActive()) return;
      last = performance.now();
      pos = el.scrollLeft;
      if (!cachedLoopW) measureLoop();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const tick = (now: number) => {
      raf = 0;
      if (!isActive()) return;
      if (now >= autoHold.current) {
        const dt = Math.min(64, now - last) / 1000;
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos += SPEED * dt;
        if (cachedLoopW > 0 && pos >= cachedLoopW) pos -= cachedLoopW;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    const hold = (ms: number) => { autoHold.current = performance.now() + ms; };
    const enter = () => { hovering = true; stop(); };
    const leave = () => { hovering = false; start(); };
    const onVisibility = () => (document.hidden ? stop() : start());
    const touch = () => hold(2500);
    const ro = new ResizeObserver(() => {
      if (visible) measureLoop();
      else cachedLoopW = 0;
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    el.addEventListener("touchstart", touch, { passive: true });
    el.addEventListener("wheel", touch, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
      el.removeEventListener("touchstart", touch);
      el.removeEventListener("wheel", touch);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [full, status]);
  function moveProjects(direction: number) {
    const element = track.current;
    if (!element) return;
    autoHold.current = performance.now() + 2500;
    navigationTarget.current = scrollProjectTrack(
      element, direction, navigationTarget.current ?? element.scrollLeft,
    );
  }
  return (
    <section
      className={`projects-section section-pad${full ? "" : " projects-section--home"}`}
      id="projects"
    >
      <div className="container">
        {!full && (
          <>
        <SectionLabel number="03 / PROOF IN EVERY PROJECT">
          SELECTED WORK
        </SectionLabel>
        <div className={`section-heading-row${full ? "" : " home-head"}`}>
          <RevealText as="h2">
            From Sirohi
            <br />
            <span className="serif-accent">to Pangong Lake.</span>
          </RevealText>
          <div>
            {full ? (
              <p>
                From critical public infrastructure to urban development,
                our work creates value that outlasts the build.
              </p>
            ) : (
              <p className="home-head-text">
                Completed and ongoing projects, from medical colleges in Rajasthan to
                national highways in Jammu & Kashmir and water supply schemes in
                Maharashtra. Public infrastructure, built for everyday use.
              </p>
            )}
            {!full && (
              <Link href="/projects/" className="underlined-link">
                View all projects <ArrowUpRight size={17} />
              </Link>
            )}
          </div>
        </div>
          </>
        )}
        <div className="project-controls">
          <div
            className="status-tabs"
            role="tablist"
            aria-label="Project status"
          >
            {(["Completed", "Ongoing"] as const).map((s) => (
              <button
                key={s}
                role="tab"
                aria-selected={status === s}
                onClick={() => changeStatus(s)}
              >
                {s} projects{" "}
                <span>
                  {projects
                    .filter((p) => p.status === s)
                    .length}
                </span>
              </button>
            ))}
          </div>
          {full ? (
            <div className="pj-filters" role="group" aria-label="Filter projects by sector">
              {["All sectors", ...new Set(projects.filter((p) => p.status === status).map((p) => p.category))].map((c) => (
                <button
                  type="button"
                  key={c}
                  aria-pressed={category === c}
                  onClick={() => { setCategory(c); keepInUrl(status, c); }}
                >
                  {c}
                  <span>
                    {projects.filter((p) => p.status === status && (c === "All sectors" || p.category === c)).length}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="project-arrows">
              <button
                aria-label="Previous projects"
                onClick={() => moveProjects(-1)}
              >
                <ArrowLeft size={20} />
              </button>
              <button
                aria-label="Next projects"
                onClick={() => moveProjects(1)}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
      {full ? (
        <>
        <h2 className="pj-sr" id="project-list-title">{status} projects</h2>
        <p className="pj-sr" aria-live="polite">
          {filtered.length} {status.toLowerCase()} projects{category !== "All sectors" ? ` in ${category}` : ""}
        </p>
        <ul className="pj-grid container" aria-labelledby="project-list-title">
          {filtered.map((p) => <ProjectTile project={p} key={p.slug} />)}
        </ul>
        </>
      ) : (
      <div
        className="project-track"
        ref={track}
        onClickCapture={(event) => {
          if (dragged.current && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
            dragged.current = false;
          }
        }}
      >
        {[...filtered.slice(0, 12).map((p) => ({ p, copy: false })), ...filtered.slice(0, 12).map((p) => ({ p, copy: true }))].map(({ p, copy }) => (
          <button
            className="project-card"
            key={copy ? `${p.slug}-loop` : p.slug}
            onClick={() => setSelected(p)}
            aria-hidden={copy || undefined}
            inert={copy || undefined}
          >
            <div className="project-image">
              <img
                src={
                  p.image?.replace(".jpg", ".webp") || sectorImages[p.category]
                }
                alt={p.image ? p.title : `${p.category} sector illustration`}
                loading="lazy" decoding="async"
                width="850"
                height="650"
              />
              <span className="project-status">
                <i />
                {p.status}
              </span>
              <span className="project-open">
                <ArrowUpRight size={23} />
              </span>
            </div>
            <div className="project-meta">
              <span>{p.category}</span>
            </div>
            <RevealText as="h3">{p.title}</RevealText>
            {p.client && <p className="project-client">Client: {p.client}</p>}
            <div className="project-card-bottom">
              <span>
                <MapPin size={12} />
                {p.location}
              </span>
              {p.value && <strong>₹{p.value} Cr</strong>}
            </div>
          </button>
        ))}
      </div>
      )}
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

const regions = [
  {
    name: "Maharashtra",
    caption: "Our home. A foundation for nationwide delivery.",
  },
  {
    name: "Rajasthan",
    caption: "Healthcare, sewerage and institutional infrastructure.",
  },
  {
    name: "Jammu & Kashmir",
    caption: "Road construction and highway connectivity.",
  },
  {
    name: "Ladakh",
    caption: "High-altitude roads connecting remote communities.",
  },
  {
    name: "Madhya Pradesh",
    caption: "Urban sanitation and sewage infrastructure.",
  },
  {
    name: "Uttar Pradesh",
    caption: "Renewable energy and public lighting systems.",
  },
  {
    name: "Odisha",
    caption: "Technology systems for public infrastructure.",
  },
  {
    name: "Arunachal Pradesh",
    caption: "Road infrastructure across challenging terrain.",
  },
  {
    name: "Himachal Pradesh",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
  {
    name: "Uttarakhand",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
  {
    name: "Haryana",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
  {
    name: "Bihar",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
  {
    name: "Assam",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
  {
    name: "Nagaland",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
  {
    name: "Gujarat",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
  {
    name: "Daman",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
  {
    name: "Karnataka",
    caption: "Regional presence documented in the 2026 corporate profile.",
  },
];
export function PresenceSection() {
  const home = useIsHome();
  const [active, setActive] = useState(0);
  const region = regions[active];
  const list = projects.filter((p) => p.state === region.name);
  const pad = (n: number) => String(n).padStart(2, "0");
  const countFor = (name: string) =>
    projects.filter((p) => p.state === name).length;
  const documented = projects.filter((p) =>
    regions.some((r) => r.name === p.state),
  ).length;
  return (
    <section
      className="presence-section prs section-pad"
      id="presence"
      aria-labelledby={home ? "presence-heading" : undefined}
      aria-label={home ? undefined : "Our presence across India"}
    >
      <div className="container">
        {home ? (
          <>
            <SectionLabel>Our presence</SectionLabel>
            <div className="prs-head home-head">
              <RevealText as="h2" id="presence-heading">
                Based in Maharashtra,
                <br />
                <span className="serif-accent">working as far as Ladakh.</span>
              </RevealText>
              <div className="prs-intro">
                <p className="home-head-text">
                  From our base in Mumbai to the high-altitude roads of Ladakh, we have a
                  documented presence in {regions.length} regions of India. Select a region
                  to see what we have documented there.
                </p>
            <dl className="prs-stats">
              <div>
                <dt>{regions.length}</dt>
                <dd>Regions</dd>
              </div>
              <div>
                <dt>{pad(documented)}</dt>
                <dd>Documented projects</dd>
              </div>
              <div>
                <dt>Mumbai</dt>
                <dd>Home base</dd>
              </div>
            </dl>
              </div>
            </div>
          </>
        ) : (
          /* On /our-presence/ the page title band is the heading; the stats lead the section */
          <div className="prs-page-stats">
            <dl className="prs-stats">
              <div>
                <dt>{regions.length}</dt>
                <dd>Regions</dd>
              </div>
              <div>
                <dt>{pad(documented)}</dt>
                <dd>Documented projects</dd>
              </div>
              <div>
                <dt>Mumbai</dt>
                <dd>Home base</dd>
              </div>
            </dl>
          </div>
        )}

        <div className="prs-body">
          <nav className="prs-list" aria-label="Explore project regions">
            <div className="prs-list-head" aria-hidden="true">
              <span>REGION</span>
              <span>PROJECTS</span>
            </div>
            <ol>
              {regions.map((r, i) => {
                const n = countFor(r.name);
                return (
                  <li key={r.name}>
                    <button
                      aria-pressed={i === active}
                      onClick={() => setActive(i)}
                    >
                      <span>{pad(i + 1)}</span>
                      <strong>{r.name}</strong>
                      <em>{pad(n)}</em>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="prs-mobile-select">
            <label htmlFor="presence-select">EXPLORE A REGION</label>
            <select
              id="presence-select"
              value={active}
              onChange={(e) => setActive(Number(e.target.value))}
            >
              {regions.map((r, i) => (
                <option value={i} key={r.name}>
                  {pad(i + 1)} / {r.name}
                </option>
              ))}
            </select>
          </div>

          <figure className="prs-stage">
            <span className="prs-tag">
              <i />
              Documented regional presence
            </span>
            <PresenceMap regions={regions} active={active} onSelect={setActive} />

            <figcaption className="prs-detail" aria-live="polite">
              <div className="prs-detail-copy" key={region.name}>
                <span className="prs-eyebrow">
                  <MapPin size={12} aria-hidden="true" />
                  {pad(active + 1)} / {pad(regions.length)} · {region.name}
                </span>
                <h3>{region.caption}</h3>
                {list.length === 0 ? (
                  <p className="prs-note">
                    The corporate profile records our presence in this region.
                    Contact our team for individual project details.
                  </p>
                ) : (
                  <ul className="prs-projects">
                    {list.slice(0, 5).map((p) => (
                      <li key={p.slug}>
                        <Link href={`/projects/${p.slug}/`}>
                          <span>{p.title}</span>
                          <small>{p.status}</small>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {list.length > 5 && (
                  <Link href="/projects/" className="prs-more">
                    +{list.length - 5} more projects in {region.name}
                    <span>
                      View all projects <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                )}
              </div>
              <small className="prs-disclaimer">
                Regional positions are indicative. Presence does not imply an
                active project; project status is identified individually.
              </small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
const strengths = [
  {
    icon: ShieldCheck,
    title: "51 projects across seven sectors",
    text: "Roads, water, buildings, waste, renewables, electrical and civil works for municipal, state and national clients.",
  },
  {
    icon: Construction,
    title: "Our own asphalt and concrete plants",
    text: "A 120 TPH asphalt plant, a CP-45 concrete plant and owned site machinery, from piling machines to sensor pavers.",
  },
  {
    icon: Users,
    title: "Led by the founder since 1994",
    text: "Mr. Ratansingh M. Rathore, founder, chairman and managing director, with more than four decades in infrastructure.",
  },
  {
    icon: TrendingUp,
    title: "Financials on the record",
    text: "Annual reports, returns and offer documents are published on our Investors page.",
  },
];
export function StrengthsSection() {
  return (
    <section className="strengths-section section-pad">
      <div className="container">
        <SectionLabel>THE WAY WE BUILD</SectionLabel>
        <div className="section-heading-row">
          <RevealText as="h2">
            Why municipal clients
            <br />
            <span className="muted">come back.</span>
          </RevealText>
        </div>
        <div className="strengths-grid">
          {strengths.map((s, i) => (
            <article key={s.title}>
              <span className="strength-number">0{i + 1}</span>
              <s.icon size={37} strokeWidth={1} />
              <RevealText as="h3">{s.title}</RevealText>
              <p>{s.text}</p>
              <span className="strength-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function EquipmentSection() {
  const [active, setActive] = useState(0);
  const current = equipment[active];
  const count = equipment.length;
  return (
    <section className="equipment-section fleet-section section-pad" id="equipment" aria-labelledby="fleet-heading">
      <div className="container">
        <SectionLabel number="THE EQUIPMENT BANK">BUILT TO DELIVER</SectionLabel>
        <div className="fleet-heading">
          <RevealText as="h2" id="fleet-heading">
            {equipment.length} machines and plants<br />
            <span className="serif-accent">we own and run.</span>
          </RevealText>
          <div className="fleet-intro">
            <p>From dumpers and transit mixers to a Wirtgen milling machine and full-depth reclamation unit, owned by R & B Infra.</p>
          </div>
        </div>
        <div className="eqb">
          <nav className="eqb-list" aria-label="Select equipment">
            <ol>
              {equipment.map((item, i) => (
                <li key={item.name}>
                  <button aria-pressed={active === i} onClick={() => setActive(i)}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <strong>{item.name}</strong>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <div className="eqb-mobile-select">
            <label htmlFor="fleet-select">EXPLORE OUR EQUIPMENT</label>
            <select id="fleet-select" value={active} onChange={(event) => setActive(Number(event.target.value))}>
              {equipment.map((item, i) => <option value={i} key={item.name}>{String(i + 1).padStart(2, "0")} / {item.name}</option>)}
            </select>
          </div>
          <figure className="eqb-stage">
            {/* Photos vary wildly in ratio/size: a blurred cover fill sits behind the uncropped photo. */}
            <div className="eqb-media" key={current.image}>
              <img className="eqb-media-fill" src={current.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              <img className="eqb-media-photo" src={current.image} alt={`${current.name}, equipment photograph from the 2026 corporate profile`} loading="lazy" decoding="async" />
            </div>
            <figcaption className="eqb-caption">
              <div className="eqb-caption-copy" key={current.name}>
                <h3>{current.name}</h3>
                <p>{current.description}</p>
              </div>
              <div className="eqb-controls">
                <div className="eqb-position" aria-live="polite" aria-atomic="true">
                  <strong>{String(active + 1).padStart(2, "0")}</strong>
                  <span>/ {String(count).padStart(2, "0")}</span>
                  <span className="sr-only">, {current.name}</span>
                </div>
                <div className="eqb-arrows">
                  <button aria-label="Previous equipment" onClick={() => setActive((value) => (value - 1 + count) % count)}><ArrowLeft size={19} /></button>
                  <button aria-label="Next equipment" onClick={() => setActive((value) => (value + 1) % count)}><ArrowRight size={19} /></button>
                </div>
              </div>
              <div className="eqb-progress" aria-hidden="true"><span style={{ width: `${((active + 1) / count) * 100}%` }} /></div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
export function LeadershipSection({ full = false }: { full?: boolean }) {
  return (
    <section
      className={`leadership-section section-pad${full ? "" : " leadership-section--compact"}`}
      id="leadership"
    >
      <div className="container">
        {!full && (
          <>
            <SectionLabel number="05 / THE PEOPLE BEHIND THE PURPOSE">
              OUR LEADERSHIP
            </SectionLabel>
            <div className="section-heading-row">
              <RevealText as="h2">
                Led by the founder
                <br />
                <span className="serif-accent">who started it in 1994.</span>
              </RevealText>
              <div>
                <Link href="/leadership/" className="underlined-link">
                  Meet our leadership <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </>
        )}
        {full ? (
          <div className="leadership-portraits">
            {leadership.map((leader) => (
              <article key={leader.name}>
                <div className="leader-portrait">
                  <img
                    src={leader.photo}
                    alt={leader.name}
                    loading="lazy" decoding="async"
                    width="500"
                    height="650"
                  />
                </div>
                <RevealText as="h3">{leader.name}</RevealText>
                <span className="leader-role">{leader.role}</span>
                <p>{leader.note}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="leader-board">
            {leadership.map((leader, i) => (
              <article className="leader-card" key={leader.name}>
                <div className="leader-portrait">
                  <img
                    src={leader.photo}
                    alt={leader.name}
                    loading="lazy" decoding="async"
                    width="160"
                    height="200"
                  />
                </div>
                <div className="leader-card-body">
                  <span className="leader-card-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leader-role">{leader.role}</span>
                  <h3>{leader.name}</h3>
                  <Link href="/leadership/" className="leader-card-link">
                    View profile <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
export function GroupSection() {
  return (
    <section className="group-section section-pad">
      <div className="container">
        <SectionLabel>THE RATHORE ECOSYSTEM</SectionLabel>
        <div className="group-layout">
          <RevealText as="h2">
            Six companies,
            <br />
            <span className="muted">from construction to power.</span>
          </RevealText>
          <p>
            R & B Infra Project Limited builds. The other five companies cover
            waste management, environmental projects, green technology, green
            gas and power.
          </p>
        </div>
        <div className="group-companies">
          {groupCompanies.map((name, i) => (
            <div key={name}>
              <span>0{i + 1}</span>
              <RevealText as="h3">{name}</RevealText>
              <div className="ecosystem-node" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function TrustSection({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const clientGroups: { label: string; note: string; items: [string, string][] }[] = [
    {
      label: "Municipal bodies",
      note: "Urban roads, water, drainage & civic works",
      items: [
        ["/images/clients/all/jodhpur-nagar-nigam.webp", "Jodhpur Nagar Nigam"],
        ["/images/clients/all/mira-bhaindar-mc.webp", "Mira Bhaindar Municipal Corporation"],
        ["/images/clients/all/mcgm.webp", "Municipal Corporation of Greater Mumbai"],
        ["/images/clients/all/surat-mc.webp", "Surat Municipal Corporation"],
        ["/images/clients/all/thane-mc.webp", "Thane Municipal Corporation"],
        ["/images/clients/all/vasai-virar-mc.webp", "Vasai Virar City Municipal Corporation"],
        ["/images/clients/all/pune-mc.webp", "Pune Municipal Corporation"],
        ["/images/clients/all/ambarnath-mc.webp", "Ambarnath Municipal Council"],
        ["/images/clients/all/kalyan-dombivli-mc.webp", "Kalyan Dombivli Municipal Corporation"],
        ["/images/clients/all/navi-mumbai-mc.webp", "Navi Mumbai Municipal Corporation"],
        ["/images/clients/all/nanded-waghala-mc.webp", "Nanded Waghala City Municipal Corporation"],
        ["/images/clients/all/bhiwandi-nizampur-mc.webp", "Bhiwandi Nizampur City Municipal Corporation"],
        ["/images/clients/all/panvel-mc.webp", "Panvel Municipal Corporation"],
      ],
    },
    {
      label: "National agencies & PSUs",
      note: "Highways, rail, ports & public enterprises",
      items: [
        ["/images/clients/all/east-central-railway.webp", "Indian Railways (East Central Railway)"],
        ["/images/clients/all/nbcc.webp", "NBCC (India) Limited"],
        ["/images/clients/all/nhidcl.webp", "NHIDCL"],
        ["/images/clients/all/jnpa.webp", "Jawaharlal Nehru Port Authority"],
        ["/images/clients/all/bro.webp", "Border Roads Organisation"],
        ["/images/clients/all/nhai.webp", "National Highways Authority of India"],
        ["/images/clients/all/lic.webp", "Life Insurance Corporation of India"],
        ["/images/clients/all/ircon-soma-tollway.webp", "Ircon Soma Tollway Pvt. Ltd."],
      ],
    },
    {
      label: "State boards & authorities",
      note: "Water, housing, energy & development",
      items: [
        ["/images/clients/all/karnataka-neeravari-nigam.webp", "Karnataka Neeravari Nigam Ltd."],
        ["/images/clients/all/jodhpur-development-authority.webp", "Jodhpur Development Authority"],
        ["/images/clients/all/phed-rajasthan.webp", "PHED Rajasthan"],
        ["/images/clients/all/gwssb.webp", "Gujarat Water Supply & Sewerage Board"],
        ["/images/clients/all/ruidp.webp", "Rajasthan Urban Infrastructure Development Project"],
        ["/images/clients/all/mmrda.webp", "Mumbai Metropolitan Region Development Authority"],
        ["/images/clients/all/midc.webp", "Maharashtra Industrial Development Corporation"],
        ["/images/clients/all/uprnn.webp", "Uttar Pradesh Rajkiya Nirman Nigam"],
        ["/images/clients/all/msphc.webp", "Maharashtra State Police Housing Corporation"],
        ["/images/clients/all/bwssb.webp", "Bangalore Water Supply & Sewerage Board"],
        ["/images/clients/all/ophwc.webp", "Odisha Police Housing & Welfare Corporation"],
        ["/images/clients/all/upneda.webp", "UP New & Renewable Energy Development Agency"],
        ["/images/clients/all/madhya-pradesh.webp", "Government of Madhya Pradesh"],
      ],
    },
  ];
  return (
    <section className="trust-section section-pad">
      <div className="container">
        {compact && (
          <>
            <SectionLabel>INSTITUTIONAL TRUST</SectionLabel>
            <div className="section-heading-row">
              <RevealText as="h2">
                34 public clients,
                <br />
                <span className="serif-accent">grouped by who they are.</span>
              </RevealText>
              <p>
                Working with public institutions
                <br />
                to deliver essential infrastructure.
              </p>
            </div>
          </>
        )}
        {!compact && (
          <nav className="trust-jump" aria-label="Client groups">
            {clientGroups.map((group) => (
              <a href={`#clients-${group.label.toLowerCase().replace(/[^a-z]+/g, "-")}`} key={group.label}>
                <strong>{group.items.length}</strong>
                <span>{group.label}</span>
              </a>
            ))}
          </nav>
        )}
        {compact ? (
          <div className="trust-marquee" aria-label="Our clients">
            {[0, 1].map((r) => {
              const all = clientGroups.flatMap((g) => g.items);
              const half = Math.ceil(all.length / 2);
              const row = r ? all.slice(half) : all.slice(0, half);
              return (
                <div className={`cm-row${r ? " cm-row--reverse" : ""}`} key={r}>
                  <ul className="cm-track">
                    {[...row, ...row].map(([src, name], i) => (
                      <li key={`${name}-${i}`} aria-hidden={i >= row.length || undefined}>
                        <div className="trust-chip">
                          <img src={src} alt="" decoding="async" draggable={false} />
                          <span>{name}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
            <Link href="/clientele/" className="underlined-link trust-all">
              View all clients <ArrowUpRight size={17} />
            </Link>
          </div>
        ) : (
        <div className="trust-roster">
            {clientGroups.map((group, g) => (
              <div className="trust-group" key={group.label} id={`clients-${group.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                <div className="trust-group-head">
                  <span className="trust-group-label">{group.label}</span>
                  <span className="trust-group-note">{group.note}</span>
                </div>
                <ul className="trust-grid">
                  {group.items.map(([src, name], i) => (
                    <li className="trust-card" key={name}>
                      <span className="trust-index">
                        {String(clientGroups.slice(0, g).reduce((n, x) => n + x.items.length, 0) + i + 1).padStart(2, "0")}
                      </span>
                      <div className="trust-logo">
                        <img src={src} alt="" width="110" height="110" loading="lazy" decoding="async" />
                      </div>
                      <span className="trust-name">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <div className="registration-block">
          <button onClick={() => setOpen(!open)} aria-expanded={open}>
            <span>Registrations & government affiliations</span>
            <span>{open ? <Minus size={20} /> : <Plus size={20} />}</span>
          </button>
          {open && (
            <>
              <div className="registration-grid">
                {registrations.map((r) => (
                  <div key={r}>
                    <ShieldCheck size={19} />
                    {r}
                  </div>
                ))}
              </div>
              <p className="registration-note">
                Registrations documented on page 15 of the 2026 corporate
                profile.
              </p>
            </>
          )}
        </div>
        <CredentialsGallery rail={compact} />
      </div>
    </section>
  );
}
export function ResponsibilitySection() {
  const home = useIsHome();
  return (
    <section className="responsibility-section section-pad">
      <div className="container">
        <SectionLabel>RESPONSIBILITY, BY DESIGN</SectionLabel>
        <div className="responsibility-layout">
          <div>
            <RevealText as="h2">
              Safety and environment,
              <br />
              <span className="serif-accent">certified to ISO 45001 and 14001.</span>
            </RevealText>
            {!home && (
              <p>
                Our responsibilities extend beyond the structures we build, to
                our people, our communities and the environment.
              </p>
            )}
            <Link className="underlined-link" href="/contact/">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="responsibility-values">
            <div>
              <ShieldCheck size={25} strokeWidth={1.3} />
              <RevealText as="h3">Incidents reported and investigated</RevealText>
              <p>
                Risk assessment, a commitment to safe working, incident
                reporting and investigation, and ongoing safety training and
                awareness.
              </p>
            </div>
            <div>
              <Recycle size={25} strokeWidth={1.3} />
              <RevealText as="h3">Communities, environment and staff</RevealText>
              <p>
                Community development, environmental stewardship, employee
                well-being, ethical governance and sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta final-cta--type">
      <div className="container">
        <SectionLabel>Work with us</SectionLabel>
        <RevealText as="h2">
          Send us a tender
          <br />
          <span className="serif-accent">or a project brief.</span>
        </RevealText>
        <div>
          <p>Send us the details of a project, tender or partnership.</p>
          <dl className="cta-contacts">
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            </div>
            <div>
              <dt>Tenders</dt>
              <dd><a href={`mailto:${company.tenderEmail}`}>{company.tenderEmail}</a></dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a href={`tel:${company.phone.replace(/-/g, "")}`}>{company.phone}</a></dd>
            </div>
          </dl>
          <div className="cta-actions">
            <Link href="/contact/" className="button button-gold">
              Discuss a project <ArrowUpRight size={19} />
            </Link>
            <Link href="/capabilities/" className="text-link">
              See what we build <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
