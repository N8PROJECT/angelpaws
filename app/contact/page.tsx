import { Interior } from "../../components/interior";
import { Action, SalonDetails } from "../../components/ui";
import { whatsapp } from "../../lib/content";

export default function Contact() {
  return <Interior title="Visit Angel Paws">
    <SalonDetails />
    <Action href={whatsapp}>Book via WhatsApp</Action>
  </Interior>;
}
