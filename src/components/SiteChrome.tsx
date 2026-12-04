"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowUp, ChevronDown, Mail, Phone, X } from "lucide-react";
import { company, projects } from "@/data/company";
import { services, governmentBuildings, investorGroups } from "@/data/legacy";
import { usePathname } from "next/navigation";
import RevealText from "./RevealText";

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <Link className={`brand ${small ? "brand-small" : ""}`} href="/">
      <span className="crest">
        <img src="/images/crest.webp" alt="" width="273" height="288" />
      </span>
      <span className="brand-text">
        RATHORE GROUP
      </span>
    </Link>
  );
}
/** Lets the projects page switch tabs when the dropdown is used on that same page. */
function announceStatus(status: string) {
  window.dispatchEvent(new CustomEvent("project-status", { detail: status }));
}
type NavChild = { label: string; href: string; count?: number; status?: string };
type NavItem = { key: string; label: string; href: string; children?: NavChild[] };
const countOf = (s: string) => projects.filter((p) => p.status === s).length;
/** Same top-level structure as the previous website: About, Services, Projects, Clientele, Investors (construction only: real estate gets its own website). */
const navItems: NavItem[] = [
  {
    key: "about",
    label: "About",
    href: "/about/",
    children: [
      { label: "About us", href: "/about/" },
      { label: "Leadership", href: "/leadership/" },
      { label: "Our presence", href: "/our-presence/" },
    ],
  },
  {
    key: "projects",
    label: "Projects",
    href: "/projects/",
    children: [
      { label: "Ongoing projects", href: "/projects/#ongoing", count: countOf("Ongoing"), status: "Ongoing" },
      { label: "Completed projects", href: "/projects/#completed", count: countOf("Completed"), status: "Completed" },
      { label: "Government buildings", href: "/projects/buildings/", count: governmentBuildings.length },
    ],
  },
  {
    key: "services",
    label: "Services",
    href: "/services/",
    children: [
      { label: "All services", href: "/services/" },
      { label: "Our capabilities", href: "/capabilities/" },
      ...services.map((x) => ({ label: x.nav, href: `/services/${x.slug}/` })),
    ],
  },
  { key: "clientele", label: "Clientele", href: "/clientele/" },
  {
    key: "investors",
    label: "Investors",
    href: "/investors/",
    children: investorGroups.map((g) => ({ label: g.title, href: `/investors/#${g.id}`, count: g.docs.length })),
  },
];
/** Which top-level item a path belongs to. */
function sectionOf(path: string) {
  if (/^\/(about|leadership|our-presence)\//.test(path)) return "about";
  if (/^\/(services|capabilities)\//.test(path)) return "services";
  if (path.startsWith("/projects/")) return "projects";
  if (path.startsWith("/clientele/")) return "clientele";
  if (path.startsWith("/investors/")) return "investors";
  return null;
}
/** Scroll progress (0–1) through the hero film, the same measure ScrollJourney plays it by; null when there is no hero. */
function heroProgress(): number | null {
  const hero = document.querySelector<HTMLElement>(".scroll-journey");
  if (!hero) return null;
  const distance = Math.max(1, hero.offsetHeight - window.innerHeight);
  return Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / distance));
}
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(
    null,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [homeKey, setHomeKey] = useState<string | null>(null);
  const [filmDone, setFilmDone] = useState(true);

  // Home page: the nav item that owns the section currently under the bar.
  // Driven by scroll position (not IntersectionObserver) so it is always exact,
  // including clearing back to nothing over the hero.
  useEffect(() => {
    if (!isHome) return;
    const sections: [string, string][] = [
      [".client-marquee", "clientele"],
      ["#at-a-glance", "about"],
      ["#about", "about"],
      ["#projects", "projects"],
      ["#capabilities", "services"],
      ["#equipment", "services"],
      ["#presence", "about"],
      ["#leadership", "about"],
    ];
    let frame = 0;
    const update = () => {
      frame = 0;
      // No section arrow while the hero film is still playing.
      const p = heroProgress();
      if (p !== null && p < 0.999) return setHomeKey(null);
      const line = window.innerHeight * 0.35;
      // The film has just ended, so the first section after it (client logos) is up next.
      let key: string | null = sections[0][1];
      for (const [sel, k] of sections) {
        const el = document.querySelector(sel);
        if (el && el.getBoundingClientRect().top <= line) key = k;
      }
      setHomeKey(key);
    };
    const handle = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
    };
  }, [isHome]);

  // Condense after a little scroll; the bar stays pinned to the top while scrolling.
  useEffect(() => {
    let frame = 0;
    const handle = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 30);
      // With a hero film on the page the line tracks the film: it fills exactly as the
      // scroll animation ends, then hands over to the section arrow. Elsewhere it tracks the page.
      const p = heroProgress();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty(
        "--hdr-progress",
        String(p ?? (max > 0 ? Math.min(y / max, 1) : 0)),
      );
      setFilmDone(p === null || p >= 0.999);
    };
    update();
    window.addEventListener("scroll", handle, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handle);
    };
  }, []);

  // Sliding gold rule follows the hovered link, falling back to the active one.
  const activeKey = isHome
    ? homeKey
    : sectionOf(pathname.endsWith("/") ? pathname : `${pathname}/`);
  const target = hovered ?? activeKey;
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    // Measure the label link itself (not the dropdown wrapper) so the rule and
    // its diamond sit centred under the item; re-measure when fonts or layout change.
    const measure = () => {
      const item = target
        ? nav.querySelector<HTMLElement>(`[data-key="${target}"] > a`)
        : null;
      if (!item) return setPill(null);
      const navBox = nav.getBoundingClientRect();
      const box = item.getBoundingClientRect();
      setPill({ left: box.left - navBox.left, width: box.width });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(nav);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [target, scrolled]);

  function openMenu() {
    dialog.current?.showModal();
  }
  function closeMenu() {
    dialog.current?.close();
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={`hdr${scrolled ? " is-scrolled" : ""}${isHome && filmDone ? " is-film-done" : ""}`}
      >
        <div className="hdr-strip">
          <span />
          <span className="hdr-strip-contact">
            <a href={`tel:${company.phone.replace(/[^0-9+]/g, "")}`}>
              <Phone size={12} /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`}>
              <Mail size={12} /> {company.email}
            </a>
          </span>
        </div>
        <div className="hdr-bar-wrap">
          <div className="hdr-bar">
            <Link
              className="hdr-brand"
              href="/"
              aria-label="Rathore Group home"
            >
              <img src="/images/crest.webp" alt="" width="273" height="288" />
              <span>
                <strong>Rathore Group</strong>
              </span>
            </Link>
            <nav
              ref={navRef}
              className="hdr-nav"
              aria-label="Main navigation"
              onMouseLeave={() => setHovered(null)}
            >
              <span
                className="hdr-rule"
                aria-hidden="true"
                style={
                  pill
                    ? {
                        transform: `translateX(${pill.left}px)`,
                        width: pill.width,
                        opacity: 1,
                      }
                    : { opacity: 0 }
                }
              />
              {navItems.map((item) => {
                const current = activeKey === item.key;
                const lit = target === item.key;
                const link = (
                  <Link
                    href={item.href}
                    className={lit ? "is-lit" : undefined}
                    aria-current={current ? "page" : undefined}
                    aria-haspopup={item.children ? "true" : undefined}
                    onFocus={() => setHovered(item.key)}
                    onBlur={() => setHovered(null)}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="hdr-dd-caret" size={13} strokeWidth={2} />
                    )}
                  </Link>
                );
                if (!item.children)
                  return (
                    <span
                      key={item.key}
                      className="hdr-dd hdr-dd--plain"
                      data-key={item.key}
                      onMouseEnter={() => setHovered(item.key)}
                    >
                      {link}
                    </span>
                  );
                return (
                  <span
                    key={item.key}
                    className="hdr-dd"
                    data-key={item.key}
                    onMouseEnter={() => setHovered(item.key)}
                  >
                    {link}
                    <span className="hdr-dd-menu" role="menu">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          role="menuitem"
                          onClick={c.status ? () => announceStatus(c.status!) : undefined}
                        >
                          <span>{c.label}</span>
                          {c.count !== undefined && (
                            <em>{String(c.count).padStart(2, "0")}</em>
                          )}
                        </Link>
                      ))}
                    </span>
                  </span>
                );
              })}
            </nav>
            <div className="hdr-actions">
              <Link href="/contact/" className="hdr-cta">
                <span>Enquire now</span>
                <i>
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </i>
              </Link>
              <button
                className="hdr-burger"
                aria-label="Open navigation"
                onClick={openMenu}
              >
                <span />
                <span />
              </button>
            </div>
          </div>
          <span className="hdr-progress" aria-hidden="true" />
        </div>
      </header>

      <dialog
        aria-label="Navigation"
        className="hdr-menu"
        ref={dialog}
      >
        <div className="hdr-menu-top">
          <Link className="hdr-brand" href="/" onClick={closeMenu}>
            <img src="/images/crest.webp" alt="" width="273" height="288" />
            <span>
              <strong>Rathore Group</strong>
            </span>
          </Link>
          <button
            className="hdr-menu-close"
            aria-label="Close navigation"
            onClick={closeMenu}
          >
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="hdr-menu-nav">
          {[
            { key: "home", label: "Home", href: "/" } as NavItem,
            ...navItems,
            { key: "contact", label: "Contact", href: "/contact/" } as NavItem,
          ].map((item, i) => [
            <Link
              key={item.key}
              href={item.href}
              onClick={closeMenu}
              style={{ animationDelay: `${0.08 + i * 0.05}s` }}
              aria-current={
                (item.key === "home" ? isHome : activeKey === item.key) ? "page" : undefined
              }
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {item.label}
              <ArrowUpRight size={22} />
            </Link>,
            item.children && (
              <div
                key={`${item.key}-sub`}
                className="hdr-menu-sub"
                style={{ animationDelay: `${0.1 + i * 0.05}s` }}
              >
                {item.children.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    onClick={() => {
                      if (c.status) announceStatus(c.status);
                      closeMenu();
                    }}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            ),
          ])}
        </nav>
        <div className="hdr-menu-foot">
          <a href={`tel:${company.phone.replace(/[^0-9+]/g, "")}`}>
            <Phone size={14} /> {company.phone}
          </a>
          <a href={`mailto:${company.email}`}>
            <Mail size={14} /> {company.email}
          </a>
          <p>Engineering infrastructure. Building a lasting legacy.</p>
        </div>
        <img
          className="hdr-menu-watermark"
          src="/images/crest.webp"
          alt=""
          aria-hidden="true"
        />
      </dialog>
    </>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Logo />
          <p>
            Engineering infrastructure.
            <br />
            Building communities. Creating a stronger future.
          </p>
        </div>
        <a href="#main" className="back-top" aria-label="Back to top">
          <ArrowUp size={22} />
        </a>
      </div>
      <div className="footer-grid">
        <div>
          <h3>
            Built on trust.
            <br />
            <span>Engineered to last.</span>
          </h3>
          <p>{company.legalName}</p>
        </div>
        <div>
          <h3 className="footer-nav-title">Explore</h3>
          {navItems.map((item) => (
            <Link key={item.key} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="footer-nav-title">Services</h3>
          {services.map((x) => (
            <Link key={x.slug} href={`/services/${x.slug}/`}>
              {x.nav}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="footer-nav-title">Get in touch</h3>
          <a href="tel:+912228957474">+91 22 2895 7474</a>
          <a href="tel:+912228958787">+91 22 2895 8787</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={`mailto:${company.tenderEmail}`}>{company.tenderEmail}</a>
          <a href={`mailto:${company.hrEmail}`}>{company.hrEmail} (careers)</a>
          <p className="footer-address">
            <strong>Registered office</strong>
            <br />
            {company.address}
          </p>
          <p className="footer-address">
            <strong>Correspondence</strong>
            <br />
            {company.corrAddress}
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Rathore Group. All rights reserved.
        </span>
        <span>
          MUMBAI, INDIA <span className="live-dot" />
        </span>
        <Link href="/privacy/">
          Privacy policy <ArrowUpRight size={12} />
        </Link>
      </div>
    </footer>
  );
}
export function PageHeading({
  label,
  title,
  description,
  parent,
  image,
  imageAlt = "",
  caption,
  compact = false,
}: {
  label: string;
  title: string;
  description: string;
  /** An extra crumb between Home and this page, e.g. Projects on a project page. */
  parent?: { href: string; label: string };
  /** A project photograph behind the title. Without one the band is plain navy. */
  image?: string;
  imageAlt?: string;
  caption?: string;
  /** A shorter band, for pages whose content must show on the first screen. */
  compact?: boolean;
}) {
  return (
    <div className={`page-heading${image ? " page-heading--photo" : ""}${compact ? " page-heading--compact" : ""}`}>
      {image && (
        <img className="page-heading-photo" src={image} alt={imageAlt} fetchPriority="high" decoding="async" />
      )}
      <div className="container">
        <div className="breadcrumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          {parent && (
            <>
              <Link href={parent.href}>{parent.label}</Link>
              <span>/</span>
            </>
          )}
          <span>{label}</span>
        </div>
        <RevealText as="h1">{title}</RevealText>
        <p>{description}</p>
        {caption && <small className="page-heading-caption">{caption}</small>}
      </div>
      <div className="heading-grid" />
    </div>
  );
}
