import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/chewy/latin-400.css";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Angel Paws | Force-Free Cat Grooming in Singapore",
  description: "Force-free, gentle cat grooming at Jalan Pelikat, Singapore, with Anna & Mom.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
