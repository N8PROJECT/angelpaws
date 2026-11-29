"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { whatsapp } from "../lib/content";
import { Action } from "./ui";

const fields = [
  { name: "coat", label: "Cat Coat Length", options: ["Short Hair", "Long Hair"] },
  { name: "service", label: "Service Needed", options: ["Basic Grooming", "Full Styling", "De-Matting"] },
  { name: "day", label: "Preferred Day", options: ["Wed", "Thu", "Fri", "Sat", "Sun"] },
] as const;

export function BookingForm() {
  const [choices, setChoices] = useState({ coat: "Short Hair", service: "Basic Grooming", day: "Wed" });
  const message = [
    "Hi Angel Paws! I'd like to check grooming availability.",
    ...fields.map(({ label, name }) => label + ": " + choices[name]),
  ].join("\n");

  return <form className="booking-form" onSubmit={(event) => event.preventDefault()}>
    {fields.map(({ name, label, options }) => <fieldset key={name}>
      <legend>{label}</legend>
      <div className="choices">
        {options.map((option) => <label className="choice" key={option}>
          <input type="radio" name={name} value={option} checked={choices[name] === option} onChange={() => setChoices((current) => ({ ...current, [name]: option }))} />
          <span>{choices[name] === option && <Check size={14} aria-hidden="true" />}{option}</span>
        </label>)}
      </div>
    </fieldset>)}
    <div className="actions"><Action href={whatsapp + "?text=" + encodeURIComponent(message)}>Check Slots on WhatsApp</Action></div>
  </form>;
}
