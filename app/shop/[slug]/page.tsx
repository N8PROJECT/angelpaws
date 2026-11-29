import { notFound } from "next/navigation";
import { Interior } from "../../../components/interior";
import { Action } from "../../../components/ui";
import { services, whatsapp } from "../../../lib/content";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export default async function Service({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return <Interior title={service.name}>
    <p>{service.description}</p>
    <div className="actions">
      <Action href={whatsapp}>Book via WhatsApp</Action>
      <Action href="/#services" kind="secondary">All Services</Action>
    </div>
  </Interior>;
}
