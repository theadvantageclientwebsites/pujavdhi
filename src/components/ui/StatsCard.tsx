import type { ReactNode } from "react";

export type StatItem = {
  icon: ReactNode;
  value: string;
  label: string;
};

type StatsCardProps = {
  stats: StatItem[];
  className?: string;
};

export default function StatsCard({ stats, className = "" }: StatsCardProps) {
  return (
    <div
      className={`
        w-full bg-white rounded-2xl
        shadow-[0_8px_40px_rgba(0,0,0,0.10)]
        px-4 sm:px-8 py-5 sm:py-6
        grid grid-cols-2 sm:grid-cols-4
        divide-y sm:divide-y-0 divide-x-0 sm:divide-x divide-[#F0EBE3]
        ${className}
      `}
    >
      {stats.map((stat, i) => (
        <div
          key={i}
          className={`
            flex flex-col items-center justify-center gap-1.5 px-3 sm:px-6 py-4 sm:py-0
            ${i % 2 === 0 ? "border-r border-[#F0EBE3] sm:border-r-0" : ""}
          `}
        >
          <span className="text-[#FF6A00] text-[24px] sm:text-[28px] leading-none">
            {stat.icon}
          </span>
          <p className="text-[13px] sm:text-[15px] font-semibold text-[#FF6A00] leading-snug">
            {stat.value}
          </p>
          <p className="text-[11px] sm:text-[14px] font-semibold text-[#4b5563] text-center leading-snug">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
