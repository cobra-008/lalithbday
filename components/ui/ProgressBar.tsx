"use client";

// ============================================================
// Premium glass-styled progress bar for kiss counter
// ============================================================

interface ProgressBarProps {
  value: number;
  max: number;
}

export default function ProgressBar({ value, max }: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);

  return (
    <div className="w-full">
      <div className="flex justify-between mb-2 text-sm text-blue-200/70">
        <span>{value} of {max}</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div
        className="relative h-3 rounded-full overflow-hidden"
        style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)",
        }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background:
              "linear-gradient(90deg, #00bfff, #7b68ee, #ff69b4)",
            boxShadow:
              "0 0 12px rgba(100,200,255,0.7), 0 0 24px rgba(100,100,255,0.4)",
            transition: "width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        />
        {/* Shine overlay */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, transparent 60%)",
          }}
        />
      </div>
    </div>
  );
}
