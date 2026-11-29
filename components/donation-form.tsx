"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { money } from "../lib/content";
import { Action } from "./ui";

const amounts = [5000, 8000, 12000, 20000];
const frequencies = ["One Time", "Monthly", "Yearly"];

export function DonationForm() {
  const [amount, setAmount] = useState(8000);
  const [frequency, setFrequency] = useState("One Time");
  return <form className="donation-form">
    <fieldset>
      <legend>Amount <span>(USD)</span></legend>
      <div className="choices">
        {amounts.map((preset) => <label className="choice" key={preset}>
          <input type="radio" name="amount" value={preset} checked={amount === preset} onChange={() => setAmount(preset)} />
          <span>{amount === preset && <Check size={14} aria-hidden="true" />}{money(preset)}</span>
        </label>)}
      </div>
    </fieldset>
    <fieldset>
      <legend>Frequency</legend>
      <div className="choices">
        {frequencies.map((option) => <label className="choice" key={option}>
          <input type="radio" name="frequency" value={option} checked={frequency === option} onChange={() => setFrequency(option)} />
          <span>{frequency === option && <Check size={14} aria-hidden="true" />}{option}</span>
        </label>)}
      </div>
    </fieldset>
    <div className="actions">
      <button type="button" disabled className="button button-primary" aria-describedby="donation-note">Donate Now</button>
      <Action href="/contact" kind="secondary" icon="phone">Schedule a Call</Action>
    </div>
    <p className="preview-note" id="donation-note">Donation preview. Payments are unavailable.</p>
  </form>;
}
