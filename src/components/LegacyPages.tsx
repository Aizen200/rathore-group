import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import ProjectTile from "./ProjectTile";
import { projects } from "@/data/company";
import { services, type Service, type Building, investorGroups } from "@/data/legacy";

export function ServicesIndex() {
  return (
    <section className="lg-section">
      <div className="container lg-service-grid">
        {services.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}/`} className="lg-service-card">
            <div className="lg-service-media">
              <img src={s.hero} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="lg-service-body">
              <span className="lg-kicker">{s.tagline}</span>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <span className="lg-more">
                Explore this service <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ServiceDetail({ service }: { service: Service }) {
  const others = services.filter((s) => s.slug !== service.slug);
  const anchor = (title: string) => `offer-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  // Infrastructure is the core business, so its page shows real projects from the project list.
  const work = service.slug === "infrastructure" ? projects.filter((p) => p.image).slice(0, 3) : [];
  return (
    <>
      <section className="sv-intro">
        <div className="container sv-intro-grid">
          <div className="sv-intro-copy">
            <span className="lg-kicker">{service.nav}</span>
            <h2>{service.tagline}</h2>
            {service.intro.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          <aside className="sv-index" aria-label="On this page">
            <span className="sv-index-label">On this page</span>
            <ol>
              {service.blocks.map((b, i) => (
                <li key={b.title}>
                  <a href={`#${anchor(b.title)}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {b.title}
                  </a>
                </li>
              ))}
            </ol>
            <Link href="/contact/" className="button button-gold">
              Discuss this service <ArrowUpRight size={17} />
            </Link>
            {service.related && (
              <div className="sv-related">
                {service.related.map((r) => (
                  <Link key={r.href} href={r.href} className="underlined-link">
                    {r.label} <ArrowUpRight size={17} />
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>
      <section className="sv-offers" aria-label={`${service.title}: what we offer`}>
        <div className="container">
          {service.blocks.map((b, i) => (
            <article key={b.title} id={anchor(b.title)} className={`sv-offer${b.image ? " sv-offer--image" : ""}`}>
              <div className="sv-offer-body">
                <span className="sv-offer-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{b.title}</h3>
                {b.text?.map((t) => (
                  <p key={t.slice(0, 32)}>{t}</p>
                ))}
                {b.items && (
                  <ul className="sv-list">
                    {b.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
              {b.image && (
                <figure className="sv-offer-media">
                  <img src={b.image} alt={b.title} loading="lazy" decoding="async" />
                </figure>
              )}
            </article>
          ))}
        </div>
      </section>
      {work.length > 0 && (
        <section className="sv-work" aria-labelledby="sv-work-title">
          <div className="container">
            <div className="sv-work-head">
              <h2 id="sv-work-title">Projects from this division</h2>
              <Link href="/projects/" className="underlined-link">
                All {projects.length} projects <ArrowUpRight size={17} />
              </Link>
            </div>
            <ul className="pj-grid">
              {work.map((p) => <ProjectTile project={p} key={p.slug} />)}
            </ul>
          </div>
        </section>
      )}
      <section className="sv-more" aria-labelledby="sv-more-title">
        <div className="container">
          <h2 id="sv-more-title" className="sv-more-title">Other services</h2>
          <ul className="sv-more-grid">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="lg-service-card">
                  <div className="lg-service-media">
                    <img src={s.hero} alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="lg-service-body">
                    <span className="lg-kicker">{s.tagline}</span>
                    <h3>{s.title}</h3>
                    <span className="lg-more">
                      Explore this service <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

const statusOrder: Building["status"][] = ["Ongoing", "Completed"];
export function BuildingGallery({ items }: { items: Building[] }) {
  return (
    <section className="lg-section">
      <div className="container lg-building-groups">
        {statusOrder
          .map((status) => ({ status, list: items.filter((i) => i.status === status) }))
          .filter((g) => g.list.length)
          .map((g) => (
            <div key={g.status} className="lg-building-group" id={g.status.toLowerCase()}>
              <div className="lg-group-head">
                <h2>{g.status} projects</h2>
                <span>{String(g.list.length).padStart(2, "0")}</span>
              </div>
              <ul className="lg-building-grid">
                {g.list.map((b) => (
                  <li key={b.name} className="lg-building">
                    <div className="lg-building-media">
                      <img src={b.image} alt={b.name} loading="lazy" decoding="async" />
                      <span className={`lg-status lg-status--${b.status.toLowerCase()}`}>{b.status}</span>
                    </div>
                    <h3>{b.name}</h3>
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>
    </section>
  );
}

export function InvestorDocuments() {
  return (
    <section className="lg-section">
      <div className="container lg-investors">
        <nav className="lg-investor-nav" aria-label="Investor sections">
          {investorGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`}>
              {g.title}
              <span>{String(g.docs.length).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
        <div className="lg-investor-groups">
          {investorGroups.map((g) => (
            <div key={g.id} id={g.id} className="lg-investor-group">
              <div className="lg-group-head">
                <h2>{g.title}</h2>
                {g.note && <p>{g.note}</p>}
              </div>
              <ul className="lg-doc-list">
                {g.docs.map((d) => (
                  <li key={d.href}>
                    <a href={d.href} target="_blank" rel="noopener">
                      <FileText size={18} strokeWidth={1.5} />
                      <span>{d.label}</span>
                      <em>
                        PDF <Download size={14} />
                      </em>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
