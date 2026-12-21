"use client";

import { useEffect, useState } from "react";
import { RiWhatsappLine, RiMailLine, RiPhoneLine } from "react-icons/ri";

const CONTACTS = [
  {
    icon:  <RiWhatsappLine size={26} />,
    label: "WhatsApp",
    color: "#25D366",
    glow:  "rgba(37,211,102,0.35)",
    href:  "https://wa.me/447864055475",
  },
  {
    icon:  <RiMailLine size={26} />,
    label: "Email Us",
    color: "#FF6A00",
    glow:  "rgba(255,106,0,0.35)",
    href:  "https://mail.google.com/mail/?view=cm&to=pujavdhi@gmail.com",
  },
  {
    icon:  <RiPhoneLine size={26} />,
    label: "Call Us",
    color: "#6B1F1F",
    glow:  "rgba(107,31,31,0.35)",
    href:  "tel:+447864055475",
  },
];

export default function FloatingContact() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((p) => (p + 1) % CONTACTS.length);
        setAnimating(false);
      }, 300);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const contact = CONTACTS[current];

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      <a
        href={contact.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={contact.label}
        className="flex items-center gap-3"
        style={{
          opacity:    animating ? 0 : 1,
          transform:  animating ? "translateY(6px)" : "translateY(0)",
          transition: animating
            ? "opacity 0.3s ease, transform 0.3s ease"
            : "opacity 0.35s ease, transform 0.35s cubic-bezier(0.34,1.4,0.64,1)",
        }}
      >
        {/* Pill */}
        <div className="flex items-center gap-2 bg-white rounded-full shadow-md px-4 py-2.5 border border-[#F0E8DF]">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: contact.color, boxShadow: `0 0 5px ${contact.glow}` }}
          />
          <span className="text-[13px] font-semibold text-[#1a1a1a] whitespace-nowrap">
            We&apos;re here to help!
          </span>
        </div>

        {/* Icon */}
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-lg"
          style={{
            backgroundColor: contact.color,
            boxShadow: `0 4px 14px ${contact.glow}`,
          }}
        >
          {contact.icon}
        </div>
      </a>
    </div>
  );
}
