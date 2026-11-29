import Image from "next/image";
import { preload } from "react-dom";
import { Heart, House, PawPrint } from "lucide-react";
import { DonationForm } from "../components/donation-form";
import { ProductGrid } from "../components/product-grid";
import { Reveal } from "../components/reveal";
import { SiteHeader } from "../components/site-header";
import { Action, ServiceActions } from "../components/ui";

const features = [
  ["Affordable Pricing", "Thoughtful care with cost in mind."],
  ["Loving Professionals", "Gentle attention for pets of every personality."],
  ["Comprehensive Services", "Support for everyday care, comfort, and nutrition."],
  ["Safe & Comfortable", "A calm environment where pets can feel at home."],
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
              <h1 id="hero-title">Care <span className="house-mark" aria-hidden="true"><House /><PawPrint /></span><br />Beyond Cost</h1>
              <p>Providing loving, affordable services that keep tails wagging and hearts happy.</p>
              <ServiceActions />
            </Reveal>
            <Reveal className="hero-visual" delay={0.08}>
              <img src={heroSource} srcSet={heroSourceSet} sizes={heroSizes} alt="Gray tabby looking through an opening in torn paper" width={968} height={1210} />
            </Reveal>
          </div>
          <Image className="peeking-dog" src="/images/peeking-dog.webp" alt="" width={387} height={465} />
        </section>
        <section className="section shell about-grid" id="about" aria-labelledby="about-title">
          <Reveal className="about-heading" stagger>
            <p className="eyebrow">Why We?</p>
            <h2 id="about-title">Best Agency For<br className="desktop-break" /> your Pet.</h2>
            <p className="section-lead">Trusted care and affordable services designed to keep your furry friends happy and healthy.</p>
          </Reveal>
          <Reveal className="about-images" stagger>
            <div className="about-arch"><Image src="/images/about.webp" alt="Illustration of a shelter volunteer spending time with two dogs" fill sizes="(max-width: 767px) 80vw, 43vw" /></div>
            <div className="cat-inset"><Image src="/images/white-cat.webp" alt="" fill sizes="190px" /></div>
            <div className="proof-card"><span className="proof-icon"><Heart size={19} aria-hidden="true" /></span><div><strong>Pet Health</strong><small>Comfort and everyday care</small></div></div>
          </Reveal>
          <Reveal className="about-features" stagger>
            <ul id="services" className="features">
              {features.map(([title, description]) => <li key={title}><PawPrint size={19} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>)}
            </ul>
            <ServiceActions />
          </Reveal>
        </section>
        <section className="section shell nutrition" id="products" aria-labelledby="products-title">
          <Reveal className="section-heading" stagger>
            <p className="eyebrow">Pet Nutritions</p>
            <h2 id="products-title">Nutritious Bites, Happy Tails</h2>
            <p id="catalog-preview" className="preview-note">Sample catalog · Prices are illustrative</p>
          </Reveal>
          <ProductGrid />
          <Reveal className="center-action"><Action href="/shop" icon="arrow">View More</Action></Reveal>
        </section>
        <section className="shell impact-section" id="impact" aria-labelledby="impact-title">
          <Reveal>
            <div className="impact-banner">
              <div className="impact-main">
                <div className="impact-portrait"><Image src="/images/golden-dog.webp" alt="" fill sizes="145px" /></div>
                <h2 id="impact-title">Every Paw, Every Heart<br />See Our Care in Action</h2>
              </div>
              <div className="impact-aside">
                <Image className="impact-pets" src="/images/pet-group.webp" alt="" width={486} height={474} sizes="165px" />
                <PawPrint size={34} aria-hidden="true" />
                <span>Pet Stories</span>
              </div>
            </div>
          </Reveal>
        </section>
        <section className="section shell donation-grid" id="donation" aria-labelledby="donation-title">
          <Reveal className="donation-copy" stagger>
            <p className="eyebrow">Donations</p>
            <h2 id="donation-title">Your Gift Changes Lives</h2>
            <p className="section-lead">Help give pets a safe place to rest, nourishing meals, and the care they need to thrive.</p>
            <DonationForm />
          </Reveal>
          <Reveal className="donation-images" delay={0.08}>
            <div className="donation-art">
              <span className="sage-circle" />
              <Image className="box-dogs" src="/images/box-dogs.webp" alt="Two young dogs in a cardboard box" width={505} height={459} sizes="(max-width: 767px) 70vw, 39vw" />
              <div className="sky-circle"><Image src="/images/golden-dog.webp" alt="" fill sizes="180px" /></div>
            </div>
          </Reveal>
        </section>
        <section className="closing" id="contact" aria-labelledby="closing-title">
          <div className="shell closing-inner">
            <Reveal className="closing-copy" stagger>
              <h2 id="closing-title">Start Your <em>Journey</em><br /> with Pet Love!</h2>
              <p>Give a little love and help pets get the care they deserve.</p>
              <div className="actions">
                <Action href="#donation" icon="arrow">Donate Now</Action>
                <Action href="/contact" kind="light" icon="phone">Schedule a Call</Action>
              </div>
            </Reveal>
            <div className="closing-animals" aria-hidden="true">
              <Image className="closing-left" src="/images/pet-group.webp" alt="" width={486} height={474} sizes="(max-width: 767px) 35vw, 22vw" />
              <Image className="closing-right" src="/images/parrot.webp" alt="" width={350} height={486} sizes="(max-width: 767px) 25vw, 20vw" />
            </div>
          </div>
        </section>
      </main>
    </div>
  </>;
}
