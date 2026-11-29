import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { money, products } from "../lib/content";
import { Reveal } from "./reveal";

export function ProductGrid() {
  return <div className="product-grid">
    {products.map((product, index) => <Reveal key={product.slug} delay={index * 0.05}>
      <article className="product-card">
        <Link className="product-media" href={`/shop/${product.slug}`} aria-label={`View ${product.name}`}>
          <Image src={`/images/${product.slug}.webp`} alt={`${product.name} concept packaging`} fill sizes="(max-width: 767px) 50vw, (max-width: 1023px) 45vw, 25vw" />
        </Link>
        <div className="product-info">
          <div><h3><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3><p>{money(product.price)}</p></div>
          <button className="icon-button cart-button" disabled aria-label={`Add ${product.name} to cart`} aria-describedby="catalog-preview"><ShoppingCart size={19} aria-hidden="true" /></button>
        </div>
      </article>
    </Reveal>)}
  </div>;
}
