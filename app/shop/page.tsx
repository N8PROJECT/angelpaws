import Link from "next/link";
import { Interior } from "../../components/interior";
import { ProductGrid } from "../../components/product-grid";
import { products } from "../../lib/content";

export default function Shop() {
  const categories = [...new Set(products.map((product) => product.category))];
  return <Interior title="Pet Nutrition">
    <p id="catalog-preview" className="preview-note">Sample catalog · Prices are illustrative</p>
    <ProductGrid />
    <section id="categories" className="categories">
      <h2>Categories</h2>
      <div className="category-grid">
        {categories.map((category) => <div key={category}>
          <h3>{category}</h3>
          <ul>{products.filter((product) => product.category === category).map((product) => <li key={product.slug}><Link href={`/shop/${product.slug}`}>{product.name}</Link></li>)}</ul>
        </div>)}
      </div>
    </section>
  </Interior>;
}
