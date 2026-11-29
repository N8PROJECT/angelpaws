import { notFound } from "next/navigation";
import { Interior } from "../../../components/interior";
import { Action } from "../../../components/ui";
import { articles } from "../../../lib/content";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return <Interior title={article.title}>
    <p>{article.text}</p>
    <Action href="/blog" kind="secondary">Back to Blog</Action>
  </Interior>;
}
