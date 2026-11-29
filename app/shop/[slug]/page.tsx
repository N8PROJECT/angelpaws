import Image from "next/image";
import { notFound } from "next/navigation";
import { Interior } from "../../../components/interior";
import { Action } from "../../../components/ui";
import { money, products } from "../../../lib/content";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return <Interior title={product.name}>
    <div className="product-detail">
      <Image src={`/images/${slug}.webp`} width={500} height={625} alt={`${product.name} concept packaging`} />
      <div><p className="eyebrow">{product.category}</p><p>{product.description}</p><p>{money(product.price)} · Illustrative price</p><p>Sample product. Purchasing is unavailable.</p><Action href="/shop" kind="secondary">Back to Shop</Action></div>
    </div>
  </Interior>;
}
