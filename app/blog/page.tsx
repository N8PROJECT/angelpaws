import Link from "next/link";
import { Interior } from "../../components/interior";
import { articles } from "../../lib/content";

export default function Blog() {
  return <Interior title="Cat Grooming Blog">
    <ul className="article-list">{articles.map((article) => <li key={article.slug}><Link href={`/blog/${article.slug}`}>{article.title}</Link></li>)}</ul>
  </Interior>;
}
