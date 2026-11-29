import Link from "next/link";
import { ArrowUpRight, PawPrint, Phone } from "lucide-react";
import type { ReactNode } from "react";

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return <Link href="/#home" className="brand" aria-label="Tailory home" onClick={onNavigate}><PawPrint aria-hidden="true" />tailory</Link>;
}

export function Action({ href, children, kind = "primary", icon }: {
  href: string; children: ReactNode; kind?: "primary" | "secondary" | "light"; icon?: "arrow" | "phone";
}) {
  return <Link href={href} className={`button button-${kind}`}>
    {icon === "phone" && <Phone size={16} aria-hidden="true" />}{children}
    {icon === "arrow" && <span className="action-arrow"><ArrowUpRight size={15} aria-hidden="true" /></span>}
  </Link>;
}

export function ServiceActions() {
  return <div className="actions"><Action href="/#services" icon="arrow">Our Services</Action><Action href="/contact" kind="secondary" icon="phone">Schedule a Call</Action></div>;
}
