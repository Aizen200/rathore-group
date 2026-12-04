import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/data/company";

/** Stand-in images for projects without a photograph of their own. */
export const sectorImages: Record<string, string> = {
  Buildings: "/images/project-silvassa.webp",
  "Water infrastructure": "/images/hero-bridge.webp",
  "Roads & transportation": "/images/road.webp",
  "Waste & renewables": "/images/waste.webp",
  "Electrical & technology": "/images/banner1.webp",
  "Renewable energy": "/images/buildings.webp",
};

export const projectImage = (p: Project) =>
  p.image?.replace(".jpg", ".webp") || sectorImages[p.category];

/** One project in a grid: photo, sector, title, place and value. Links to the project page. */
export default function ProjectTile({ project: p }: { project: Project }) {
  return (
    <li className="pj-tile">
      <Link href={`/projects/${p.slug}/`}>
        <span className="pj-tile-image">
          <img
            src={projectImage(p)}
            alt=""
            loading="lazy"
            decoding="async"
            width="800"
            height="600"
          />
          <span className="pj-tile-open" aria-hidden="true"><ArrowUpRight size={20} /></span>
        </span>
        <span className="pj-tile-sector">{p.category}</span>
        <h3>{p.title}</h3>
        <span className="pj-tile-foot">
          <span><MapPin size={14} aria-hidden="true" />{p.location}</span>
          {p.value && <strong>₹{p.value}<small> Cr</small></strong>}
        </span>
      </Link>
    </li>
  );
}
