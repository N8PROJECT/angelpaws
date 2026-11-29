"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, whatsapp } from "../lib/content";
import { Action, Brand } from "./ui";

export function SiteHeader({ interior = false }: { interior?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const syncScroll = () => setScrolled(window.scrollY > 8);
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  return <header className={interior ? "site-header interior-header" : "site-header"} data-scrolled={scrolled}>
    <div className="shell header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href || (href === "/#home" && pathname === "/") ? "page" : undefined}>{label}</Link>)}
      </nav>
      <div className="header-cta"><Action href={whatsapp}>Book via WhatsApp</Action></div>
      <button ref={menu} className="icon-button menu-trigger" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu aria-hidden="true" /></button>
    </div>
    <dialog ref={dialog} className="mobile-dialog" aria-label="Main navigation" onClose={() => menu.current?.focus({ preventScroll: true })}>
      <div className="drawer-top"><Brand onNavigate={() => dialog.current?.close()} /><button autoFocus className="icon-button" aria-label="Close navigation" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button></div>
      <nav aria-label="Mobile navigation">{[...navigation, ["Book via WhatsApp", whatsapp]].map(([label, href]) => <Link key={href} href={href} onClick={() => dialog.current?.close()}>{label}</Link>)}</nav>
    </dialog>
  </header>;
}
