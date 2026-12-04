import { clientLogos } from "@/data/company";
import { SectionLabel } from "./Sections";

/** Two rows of client logos drifting in opposite directions, right below the hero. */
export default function ClientMarquee() {
  const half = Math.ceil(clientLogos.length / 2);
  const rows = [clientLogos.slice(0, half), clientLogos.slice(half)];
  return (
    <section className="client-marquee" aria-labelledby="client-marquee-title">
      <div className="container client-marquee-head">
        <SectionLabel>Our clientele</SectionLabel>
        <div className="home-head">
          <h2 id="client-marquee-title">
            Municipal corporations<span className="rt-br"> </span>
            <span className="serif-accent">from Thane to Jodhpur.</span>
          </h2>
          <p className="home-head-text">
            Thane Municipal Corporation is the client on 10 of the projects listed on this site,
            the Municipal Corporation of Greater Mumbai on 5 and MMRDA on 3.
          </p>
        </div>
      </div>
      {rows.map((row, r) => (
        <div className={`cm-row${r ? " cm-row--reverse" : ""}`} key={r}>
          <ul className="cm-track">
            {[...row, ...row].map((c, i) => (
              <li key={`${c.slug}-${i}`} aria-hidden={i >= row.length || undefined}>
                <img
                  src={`/images/clients/profile/${c.slug}.webp`}
                  alt={i < row.length ? c.name : ""}
                  title={c.name}
                  decoding="async"
                  draggable={false}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
