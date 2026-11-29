import Link from "next/link";
import { ArrowUpRight, Bath, Heart, Scissors } from "lucide-react";
import { services } from "../lib/content";
import { Reveal } from "./reveal";

const icons = { bath: Bath, scissors: Scissors, heart: Heart };

export function ServiceGrid() {
  return <div className="service-grid">
    {services.map((service, index) => {
      const Icon = icons[service.icon];
      return <Reveal key={service.slug} delay={index * 0.05}>
        <article className="service-card">
          <Link className="service-media" href={`/shop/${service.slug}`} aria-label={service.name}><Icon aria-hidden="true" /></Link>
          <div className="service-info">
            <div><h3><Link href={`/shop/${service.slug}`}>{service.name}</Link></h3><p>{service.description}</p></div>
            <Link className="icon-button service-link" href={`/shop/${service.slug}`} aria-label={`About ${service.name}`}><ArrowUpRight size={19} aria-hidden="true" /></Link>
          </div>
        </article>
      </Reveal>;
    })}
  </div>;
}
