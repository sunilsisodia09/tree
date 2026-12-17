
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { navigation, school } from "@/data/school";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">

        {/* SCHOOL BRAND */}
        <Link
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <div className="brand-logo">
            <Image
              src="/logo.jpeg"
              alt="Banyan Tree World School Logo"
              width={76}
              height={76}
              priority
            />
          </div>

          <span className="brand-copy">
            <strong>BANYAN TREE</strong>
            <small>WORLD SCHOOL</small>
            <span className="brand-tagline">
              LEARNING • GROWING • THRIVING
            </span>
          </span>
        </Link>

        {/* DESKTOP AND MOBILE NAVIGATION */}
        <nav className={`nav-links ${open ? "is-open" : ""}`}>
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/admissions"
            className="nav-mobile-cta"
            onClick={() => setOpen(false)}
          >
            Enquire Now
            <ArrowUpRight size={17} />
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <Link href="/admissions" className="nav-cta">
          <span>Enquire Now</span>
          <ArrowUpRight size={17} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="nav-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  );
}
