"use client";

import { useState } from "react";

export default function AdmissionForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const phone = String(form.get("phone") || "");
    const grade = String(form.get("grade") || "");
    const message = `Admission enquiry from ${name}. Phone: ${phone}. Grade: ${grade}.`;
    // Configure a verified school WhatsApp number in data/school.ts before enabling a live handoff.
    setSent(true);
    console.info(message);
  }

  return (
    <form className="surface-card" onSubmit={handleSubmit}>
      <h3>Request admission information</h3>
      <p>Complete this form and the school can follow up once the official contact integration is configured.</p>
      <div className="form-grid">
        <div className="field"><label htmlFor="name">Parent / Guardian name</label><input id="name" name="name" required placeholder="Your full name"/></div>
        <div className="field"><label htmlFor="phone">Contact number</label><input id="phone" name="phone" required inputMode="tel" placeholder="Your phone number"/></div>
        <div className="field field--full"><label htmlFor="grade">Grade / class interested in</label><select id="grade" name="grade" required defaultValue=""><option value="" disabled>Select a grade</option><option>Pre-primary</option><option>Primary</option><option>Middle school</option><option>Senior school</option><option>Other / not sure</option></select></div>
        <div className="field field--full"><button className="btn" type="submit">Submit enquiry</button></div>
      </div>
      {sent && <p role="status">Your details have been captured in this demo. Connect the school&apos;s verified form endpoint before publishing.</p>}
    </form>
  );
}

