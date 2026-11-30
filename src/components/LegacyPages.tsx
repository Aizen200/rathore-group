import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import RevealText from "./RevealText";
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
                Read more <ArrowUpRight size={16} />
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
  return (
    <>
      <section className="lg-section">
        <div className="container lg-service-intro">
          <div className="lg-service-hero">
            <img src={service.hero} alt={service.title} fetchPriority="high" decoding="async" />
          </div>
          <div className="lg-prose">
            <span className="lg-kicker">{service.tagline}</span>
            {service.intro.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            {service.related && (
              <div className="lg-related">
                {service.related.map((r) => (
                  <Link key={r.href} href={r.href} className="underlined-link">
                    {r.label} <ArrowUpRight size={17} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="lg-section lg-section--alt">
        <div className="container lg-blocks">
          {service.blocks.map((b) => (
            <article key={b.title} className={`lg-block${b.image ? " has-image" : ""}`}>
              {b.image && (
                <div className="lg-block-media">
                  <img src={b.image} alt={b.title} loading="lazy" decoding="async" />
                </div>
              )}
              <div className="lg-block-body">
                <RevealText as="h3">{b.title}</RevealText>
                {b.text?.map((t) => (
                  <p key={t.slice(0, 32)}>{t}</p>
                ))}
                {b.items && (
                  <ul className="lg-chips">
                    {b.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="lg-section">
        <div className="container">
          <span className="lg-kicker">More services</span>
          <ul className="lg-other-services">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`}>
                  {s.title} <ArrowUpRight size={16} />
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
