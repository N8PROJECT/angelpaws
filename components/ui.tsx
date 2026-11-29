import Link from "next/link";
import { ArrowUpRight, PawPrint, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { address, hours, instagram, whatsapp } from "../lib/content";

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return <Link href="/#home" className="brand" aria-label="Angel Paws home" onClick={onNavigate}><PawPrint aria-hidden="true" />Angel Paws</Link>;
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
  return <div className="actions"><Action href={whatsapp}>Book via WhatsApp</Action><Action href="/#services" kind="secondary">Our Services</Action></div>;
}

export function SalonDetails() {
  return <>
    <p>Angel Paws · {address}</p>
    <p>{hours}</p>
    <p>WhatsApp: <a href={whatsapp}>+65 8750 4143</a> · Instagram: <a href={instagram}>@angelpaws_sg</a></p>
  </>;
}
