"use client";

import { RiWhatsappLine, RiMailLine, RiPhoneLine } from "react-icons/ri";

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
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">
      {CONTACTS.map((c, i) => (
        <a
          key={i}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={c.label}
          className="group flex items-center gap-2"
        >
          {/* Label tooltip on hover */}
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#1a1a1a] text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-md">
            {c.label}
          </span>
          {/* Icon */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-200 flex-shrink-0"
            style={{ backgroundColor: c.color }}
          >
            {c.icon}
          </div>
        </a>
      ))}
    </div>
  );
}
