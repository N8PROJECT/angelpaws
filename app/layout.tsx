import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/chewy/latin-400.css";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tailory | Care Beyond Cost",
  description: "Explore Tailory’s approach to affordable pet care, everyday nutrition, and animal welfare.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
