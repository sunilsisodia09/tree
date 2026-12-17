
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Facebook,
  Instagram,
  Youtube,
  Heart,
} from "lucide-react";
import "./Footer.css";

const activities = [
  { label: "Creative Activities", href: "/activities/creative-activities" },
  { label: "Sport Activities", href: "/activities/sport-activities" },
  { label: "Table/Floor Toys", href: "/activities/table-floor-toys" },
  { label: "Water Games", href: "/activities/water-games" },
  { label: "Building Blocks", href: "/activities/building-blocks" },
  { label: "Outdoor Games", href: "/activities/outdoor-games" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Activities", href: "/activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
  { label: "Admissions", href: "/admissions" },
];

export default function Footer() {
  return (
    <footer className="school-footer">
      {/* TOP FOOTER */}
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-grid">

            {/* SCHOOL BRAND */}
            <div className="footer-column footer-about">
              <Link href="/" className="footer-logo">
                <Image
                  src="https://banyantreeschool.co.in/wp-content/uploads/2023/09/images-removebg-preview.png"
                  alt="Banyan Tree World School"
                  width={90}
                  height={90}
                  className="footer-logo-image"
                  unoptimized
                />
              </Link>

              <h3 className="footer-school-name">
                Banyan Tree <span>World School</span>
              </h3>

              <p className="footer-description">
                Banyan Tree World School is a playgroup school in Dehradun,
                running under the umbrella of Banyan Tree Educational and
                Welfare Society, Uttarakhand.
              </p>

              <div className="footer-socials">
                <a
                  href="https://www.facebook.com/share/1DnLDSAJ13/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>

                <a
                  href="https://www.instagram.com/banyan_tree_world_school?fqnt=MWZ2NmoxNWhpaDEzbA==s"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>

                <a
                  href="https://youtube.com/@banyantreeworldschool?si=r2kX_c7WqCB3YzG_"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>

            {/* QUICK LINKS */}
            <div className="footer-column">
              <h3 className="footer-heading">Quick Links</h3>

              <ul className="footer-link-list">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <ArrowUpRight size={15} />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ACTIVITIES */}
            <div className="footer-column">
              <h3 className="footer-heading">Useful Links</h3>

              <ul className="footer-link-list">
                {activities.map((activity) => (
                  <li key={activity.href}>
                    <Link href={activity.href}>
                      <ArrowUpRight size={15} />
                      {activity.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT DETAILS */}
            <div className="footer-column footer-contact">
              <h3 className="footer-heading">Contact Us</h3>

              <div className="footer-branch">
                <h4>Main Branch</h4>

                <div className="footer-contact-item">
                  <MapPin size={19} />
                  <p>Street No. 7, Rajender Nagar, Dehradun</p>
                </div>

                <a
                  href="tel:+919536353994"
                  className="footer-contact-item"
                >
                  <Phone size={19} />
                  <span>+91 9536353994</span>
                </a>

                <a
                  href="mailto:info@banyantreeschool.co.in"
                  className="footer-contact-item"
                >
                  <Mail size={19} />
                  <span>info@banyantreeschool.co.in</span>
                </a>
              </div>

              {/* <div className="footer-branch">
                <h4>Second Branch</h4>

                <div className="footer-contact-item">
                  <MapPin size={19} />
                  <p>
                    221, Indra Nagar, Vasant Vihar, near Vaibhav Sweet Shop
                  </p>
                </div>

                <a
                  href="tel:+917302928247"
                  className="footer-contact-item"
                >
                  <Phone size={19} />
                  <span>+91 7302928247</span>
                </a>

                <a
                  href="mailto:info@banyantreeschool.co.in"
                  className="footer-contact-item"
                >
                  <Mail size={19} />
                  <span>info@banyantreeschool.co.in</span>
                </a>
              </div> */}
            </div>

          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>
            © {new Date().getFullYear()} Banyan Tree World School.
            All Rights Reserved.
          </p>

          <p className="footer-made">
            Made with <Heart size={14} fill="currentColor" /> for little learners
          </p>
        </div>
      </div>
    </footer>
  );
}
