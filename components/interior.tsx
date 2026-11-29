import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { Action } from "./ui";
import { Reveal } from "./reveal";

export function Interior({ title, children }: { title: string; children: ReactNode }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader interior />
    <main id="main" className="shell section interior">
      <Reveal className="interior-content" stagger>
        <h1>{title}</h1>
        {children}
        <div className="interior-back"><Action href="/" kind="secondary">Back to Home</Action></div>
      </Reveal>
    </main>
  </>;
}
