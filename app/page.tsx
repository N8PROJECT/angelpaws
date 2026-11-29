import Image from "next/image";
import { preload } from "react-dom";
import { Heart, PawPrint } from "lucide-react";
import { BookingForm } from "../components/booking-form";
import { ServiceGrid } from "../components/service-grid";
import { Reveal } from "../components/reveal";
import { SiteHeader } from "../components/site-header";
import { Action, SalonDetails, ServiceActions } from "../components/ui";
import { whatsapp } from "../lib/content";

const features = [
  ["Feline-Only Salon", "A quiet space dedicated to cats."],
  ["Anna & Mom", "A women-owned salon with a personal touch."],
  ["Force-Free Handling", "Gentle grooming without pinning or scruffing."],
  ["Cage-Free Care", "A low-stress approach for shy and rescued cats."],
];

const heroSource = "/images/hero.webp";
const heroSourceSet = "/images/hero-480.webp 480w, /images/hero-720.webp 720w, /images/hero.webp 968w";
const heroSizes = "(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 54vw";

export default function Home() {
  preload(heroSource, { as: "image", imageSrcSet: heroSourceSet, imageSizes: heroSizes });
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="hero-surface">
      <SiteHeader />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <Reveal className="hero-copy" stagger>
              <p className="eyebrow">5.0★ Google Rating (452 Reviews) · Dedicated Cat Grooming Salon</p>
              <h1 id="hero-title">Force-Free, Gentle Cat Grooming at Jalan Pelikat</h1>
              <p>No pinning, no scruffing—run by Anna & Mom with patience and love so even shy or rescued cats feel safe and calm.</p>
              <ServiceActions />
            </Reveal>
            <Reveal className="hero-visual" delay={0.08}>
              <img src={heroSource} srcSet={heroSourceSet} sizes={heroSizes} alt="Gray tabby looking through an opening in torn paper" width={968} height={1210} />
            </Reveal>
          </div>
          <Image className="peeking-cat" src="/images/white-cat.webp" alt="" width={387} height={465} />
        </section>
        <section className="section shell about-grid" id="about" aria-labelledby="about-title">
          <Reveal className="about-heading" stagger>
            <p className="eyebrow">About Angel Paws</p>
            <h2 id="about-title">Meet Anna & Mom</h2>
            <p className="section-lead">Angel Paws is a women-owned, feline-only salon in Singapore. Anna & Mom specialize in calm, low-stress grooming without scruffing or cages.</p>
          </Reveal>
          <Reveal className="about-images" stagger>
            <div className="about-arch"><Image src="/images/hero.webp" alt="Gray tabby peeking through an opening" fill sizes="(max-width: 767px) 80vw, 43vw" /></div>
            <div className="cat-inset"><Image src="/images/white-cat.webp" alt="" fill sizes="190px" /></div>
            <div className="proof-card"><span className="proof-icon"><Heart size={19} aria-hidden="true" /></span><div><strong>Force-Free Care</strong><small>At your cat’s pace</small></div></div>
          </Reveal>
          <Reveal className="about-features" stagger>
            <ul className="features">
              {features.map(([title, description]) => <li key={title}><PawPrint size={19} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>)}
            </ul>
            <ServiceActions />
          </Reveal>
        </section>
        <section className="section shell services" id="services" aria-labelledby="services-title">
          <Reveal className="section-heading" stagger>
            <h2 id="services-title">Cat Grooming Services</h2>
          </Reveal>
          <ServiceGrid />
          <Reveal className="center-action"><Action href="#booking">Choose a Service & Day</Action></Reveal>
        </section>
        <section className="shell impact-section" id="reviews" aria-label="Customer review">
          <Reveal>
            <div className="impact-banner">
              <div className="impact-main">
                <div className="impact-portrait"><Image src="/images/white-cat.webp" alt="" fill sizes="145px" /></div>
                <figure><blockquote>“Brought my kitty for grooming at Angel Paws and he came back looking like a teddy bear! Big thank you to Anna and her Mom for being so patient.”</blockquote><figcaption>— Verified Google Review</figcaption></figure>
              </div>
              <div className="impact-aside">
                <PawPrint size={34} aria-hidden="true" />
                <span>5.0★ Google Rating</span>
              </div>
            </div>
          </Reveal>
        </section>
        <section className="section shell booking-grid" id="booking" aria-labelledby="booking-title">
          <Reveal stagger>
            <h2 id="booking-title">Book a Grooming Visit</h2>
            <BookingForm />
          </Reveal>
          <Reveal className="booking-images" delay={0.08}>
            <div className="booking-art">
              <span className="lavender-blob" />
              <Image className="booking-cat" src="/images/white-cat.webp" alt="" width={505} height={459} sizes="(max-width: 767px) 70vw, 39vw" />
              <div className="lavender-circle"><Image src="/images/hero.webp" alt="" fill sizes="180px" /></div>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="closing" id="contact" aria-labelledby="closing-title">
          <div className="shell closing-inner">
            <Reveal className="closing-copy" stagger>
              <h2 id="closing-title">Visit <em>Angel Paws</em></h2>
              <SalonDetails />
              <div className="actions">
                <Action href={whatsapp}>Book via WhatsApp</Action>
              </div>
            </Reveal>
            <div className="closing-animals" aria-hidden="true">
              <Image className="closing-left" src="/images/white-cat.webp" alt="" width={486} height={474} sizes="(max-width: 767px) 35vw, 22vw" />
              <PawPrint className="closing-right closing-paw" />
            </div>
          </div>
      </footer>
    </div>
  </>;
}
