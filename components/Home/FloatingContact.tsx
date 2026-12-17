
"use client";

import { Phone, MessageCircle } from "lucide-react";
import "./floating-contact.css";

const PHONE_NUMBER = "919536353994";

export default function FloatingContact() {
  const whatsappMessage = encodeURIComponent(
    "Hello Banyan Tree School, I would like to enquire about admission."
  );

  return (
    <div className="floating-contact">
      <a
        href={`https://wa.me/${PHONE_NUMBER}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-whatsapp"
        aria-label="Chat with Banyan Tree School on WhatsApp"
      >
        <MessageCircle size={25} />
        <span className="floating-tooltip">WhatsApp Us</span>
      </a>

      <a
        href={`tel:+${PHONE_NUMBER}`}
        className="floating-btn floating-call"
        aria-label="Call Banyan Tree School"
      >
        <Phone size={23} />
        <span className="floating-tooltip">Call Us</span>
      </a>
    </div>
  );
}
