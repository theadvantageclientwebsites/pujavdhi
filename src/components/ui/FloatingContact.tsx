"use client";

import { useState } from "react";
import { RiWhatsappLine, RiMailLine, RiPhoneLine, RiMenuLine, RiCloseLine } from "react-icons/ri";

const CONTACTS = [
  {
    icon:  <RiPhoneLine size={22} />,
    label: "Call Us",
    color: "#6B1F1F",
    href:  "tel:+447864055475",
  },
  {
    icon:  <RiMailLine size={22} />,
    label: "Email Us",
    color: "#FF6A00",
    href:  "https://mail.google.com/mail/?view=cm&to=pujavdhi@gmail.com",
  },
  {
    icon:  <RiWhatsappLine size={22} />,
    label: "WhatsApp",
    color: "#25D366",
    href:  "https://wa.me/447864055475",
  },
];

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">

      {/* Contact icons — slide up when open */}
      {CONTACTS.map((c, i) => (
        <a
          key={i}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={c.label}
          className="group flex items-center gap-2"
          style={{
            opacity:    open ? 1 : 0,
            transform:  open ? "translateY(0) scale(1)" : "translateY(16px) scale(0.8)",
            transition: `opacity 0.25s ease ${i * 60}ms, transform 0.25s cubic-bezier(0.34,1.4,0.64,1) ${i * 60}ms`,
            pointerEvents: open ? "auto" : "none",
          }}
        >
          {/* Label tooltip */}
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#1a1a1a] text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap">
            {c.label}
          </span>
          {/* Icon button */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-200 flex-shrink-0"
            style={{ backgroundColor: c.color }}
          >
            {c.icon}
          </div>
        </a>
      ))}

      {/* Hamburger / Close toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open contact menu"}
        className="w-12 h-12 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center shadow-xl hover:bg-[#FF6A00] transition-colors duration-300"
      >
        <span
          style={{
            display: "inline-flex",
            transition: "transform 0.3s ease, opacity 0.3s ease",
            position: "absolute",
            opacity: open ? 0 : 1,
            transform: open ? "rotate(90deg) scale(0)" : "rotate(0deg) scale(1)",
          }}
        >
          <RiMenuLine size={22} />
        </span>
        <span
          style={{
            display: "inline-flex",
            transition: "transform 0.3s ease, opacity 0.3s ease",
            position: "absolute",
            opacity: open ? 1 : 0,
            transform: open ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0)",
          }}
        >
          <RiCloseLine size={22} />
        </span>
      </button>

    </div>
  );
}
