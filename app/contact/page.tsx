
"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import {
  Send,
  MessageCircle,
  Phone,
  MapPin,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import "./contact.css";

const MAIN_PHONE = "9536353994";
const SECOND_PHONE = "7302928247";
const EMAIL = "info@banyantreeschool.co.in";

const branches = [
  {
    name: "Main Branch",
    address: "Street No. 7, Rajender Nagar, Dehradun, Uttarakhand",
    phone: MAIN_PHONE,
    map: "https://www.google.com/maps/search/?api=1&query=Street+No+7+Rajender+Nagar+Dehradun",
    embed:
      "https://maps.google.com/maps?q=Street%20No%207%20Rajender%20Nagar%20Dehradun&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  {
    name: "Second Branch",
    address:
      "221, Indra Nagar, Vasant Vihar, Near Vaibhav Sweet Shop, Dehradun, Uttarakhand",
    phone: SECOND_PHONE,
    map: "https://www.google.com/maps/search/?api=1&query=221+Indra+Nagar+Vasant+Vihar+Dehradun",
    embed:
      "https://maps.google.com/maps?q=221%20Indra%20Nagar%20Vasant%20Vihar%20Dehradun&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
];

export default function ContactForm() {
  const [form, setForm] = useState({
    fatherName: "",
    phone: "",
    email: "",
    studentName: "",
    studentClass: "",
    message: "",
  });

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    const message = `
BANYAN TREE SCHOOL - ADMISSION ENQUIRY

Father&apos;s Name: ${form.fatherName}
Mobile Number: ${form.phone}
Email Address: ${form.email}
Student&apos;s Name: ${form.studentName}
Applying For: ${form.studentClass}

Message: ${form.message || "No additional message"}
`;

    const whatsappURL = `https://wa.me/91${MAIN_PHONE}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="admission-form-section" id="contact">
      <div className="admission-form-container">

        {/* SECTION HEADING */}
        <div className="admission-form-heading">
          <span className="admission-form-eyebrow">
            <MessageCircle size={15} />
            GET IN TOUCH
          </span>

          <h2>
            Let&apos;s Connect & <span>Grow Together</span>
          </h2>

          <p>
            Have questions about admissions? Contact our school team or
            submit your enquiry. We will be happy to help you.
          </p>
        </div>

        {/* CONTACT INFORMATION */}
        <div className="contact-info-grid">

          <a
            href={`tel:+91${MAIN_PHONE}`}
            className="contact-info-card"
          >
            <div className="contact-info-icon">
              <Phone size={23} />
            </div>
            <div>
              <span>CALL OUR MAIN BRANCH</span>
              <h3>+91 {MAIN_PHONE}</h3>
              <p>Speak with our school team</p>
            </div>
            <ArrowUpRight className="contact-info-arrow" size={20} />
          </a>

          <a
            href={`https://wa.me/91${MAIN_PHONE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-info-card"
          >
            <div className="contact-info-icon whatsapp-icon">
              <MessageCircle size={23} />
            </div>
            <div>
              <span>WHATSAPP ENQUIRY</span>
              <h3>Chat With Us</h3>
              <p>Send us your admission questions</p>
            </div>
            <ArrowUpRight className="contact-info-arrow" size={20} />
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="contact-info-card"
          >
            <div className="contact-info-icon">
              <Mail size={23} />
            </div>
            <div>
              <span>EMAIL ADDRESS</span>
              <h3>{EMAIL}</h3>
              <p>Write to our school team</p>
            </div>
            <ArrowUpRight className="contact-info-arrow" size={20} />
          </a>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <Clock size={23} />
            </div>
            <div>
              <span>VISIT OUR SCHOOL</span>
              <h3>School Office</h3>
              <p>Connect with us for a school visit</p>
            </div>
          </div>

        </div>

        {/* FORM + CONTACT DETAILS */}
        <div className="contact-main-grid">

          <div className="admission-form-card">

            <div className="admission-form-card-heading">
              <div>
                <span>ADMISSION ENQUIRY</span>
                <h3>Tell Us About Your Child</h3>
                <p>Fields marked with * are required.</p>
              </div>

              <div className="admission-form-icon">
                <MessageCircle size={27} />
              </div>
            </div>

            <form
              className="admission-contact-form"
              onSubmit={handleSubmit}
            >
              <div className="form-field">
                <label htmlFor="fatherName">
                  Father&apos;s Name <span>*</span>
                </label>
                <input
                  type="text"
                  id="fatherName"
                  name="fatherName"
                  placeholder="Enter father&apos;s full name"
                  value={form.fatherName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="phone">
                    Mobile Number <span>*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={10}
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="email">
                    Email Address <span>*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter email address"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="studentName">
                  Student&apos;s Name <span>*</span>
                </label>
                <input
                  type="text"
                  id="studentName"
                  name="studentName"
                  placeholder="Enter child&apos;s full name"
                  value={form.studentName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="studentClass">
                  Applying For Class <span>*</span>
                </label>
                <select
                  id="studentClass"
                  name="studentClass"
                  value={form.studentClass}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a class</option>
                  <option value="Playgroup">Playgroup</option>
                  <option value="Nursery">Nursery</option>
                  <option value="LKG">LKG</option>
                  <option value="UKG">UKG</option>
                  <option value="Class 1">Class 1</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message">
                  Your Message{" "}
                  <span className="optional">(Optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us how we can help you..."
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                <span>Submit Enquiry on WhatsApp</span>
                <Send size={18} />
              </button>

              <p className="form-note">
                <MessageCircle size={14} />
                Your enquiry details will open in WhatsApp.
              </p>
            </form>
          </div>

          {/* BRANCH DETAILS */}
          <div className="contact-branches">
            <span className="contact-side-eyebrow">OUR LOCATIONS</span>
            <h3>Visit Our <span>Branches</span></h3>
            <p className="contact-side-description">
              We welcome parents to visit our campuses and learn more
              about our learning environment.
            </p>

            {branches.map((branch) => (
              <div className="branch-card" key={branch.name}>
                <div className="branch-heading">
                  <div className="branch-icon">
                    <MapPin size={20} />
                  </div>
                  <h4>{branch.name}</h4>
                </div>

                <p className="branch-address">{branch.address}</p>

                <a
                  href={`tel:+91${branch.phone}`}
                  className="branch-phone"
                >
                  <Phone size={16} />
                  +91 {branch.phone}
                </a>

                <a
                  href={branch.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="branch-map-link"
                >
                  Get Directions <ArrowUpRight size={16} />
                </a>

                <div className="branch-map">
                  <iframe
                    src={branch.embed}
                    title={`${branch.name} Google Maps location`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}

            <a
              href={`https://wa.me/91${MAIN_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp-cta"
            >
              <MessageCircle size={20} />
              Chat With Our Team
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>

        <div className="admission-form-bottom">
          <span className="admission-bottom-line"></span>
          <p>
            We look forward to welcoming your little one to
            <strong> Banyan Tree School.</strong>
          </p>
          <span className="admission-bottom-line"></span>
        </div>

      </div>
    </section>
  );
}

