import React from "react";

export type ReceiptStatus = "pending" | "reading" | "processing" | "complete" | "failed";

interface ReceiptStatusBadgeProps {
  status: ReceiptStatus;
}

const STATUS_CONFIG: Record<ReceiptStatus, { label: string; bg: string; color: string; animate: "none" | "pulse" | "spin" }> = {
  pending:    { label: "Pending",    bg: "#F3F4F6", color: "#6B7280", animate: "none"  },
  reading:    { label: "Reading",    bg: "#EFF6FF", color: "#2563EB", animate: "pulse" },
  processing: { label: "Processing", bg: "#FFF7ED", color: "#C2410C", animate: "spin"  },
  complete:   { label: "Complete",   bg: "#F0FDF4", color: "#15803D", animate: "none"  },
  failed:     { label: "Failed",     bg: "#FEF2F2", color: "#DC2626", animate: "none"  },
};

const ReceiptStatusBadge: React.FC<ReceiptStatusBadgeProps> = ({ status }) => {
  const cfg = STATUS_CONFIG[status];

  const indicator = () => {
    if (cfg.animate === "spin") {
      return (
        <span style={{
          width: 8, height: 8, borderRadius: "50%",
          border: `1.5px solid ${cfg.color}33`,
          borderTopColor: cfg.color,
          display: "inline-block",
          animation: "statusSpin 0.7s linear infinite",
          flexShrink: 0,
        }} />
      );
    }
    if (cfg.animate === "pulse") {
      return (
        <span style={{
          width: 7, height: 7, borderRadius: "50%",
          background: cfg.color,
          display: "inline-block",
          animation: "statusPulse 1.2s ease infinite",
          flexShrink: 0,
        }} />
      );
    }
    if (status === "complete") {
      return (
        <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke={cfg.color} strokeWidth="2.5" strokeLinecap="round">
          <polyline points="1.5 6 4.5 9 10.5 3" />
        </svg>
      );
    }
    if (status === "failed") {
      return (
        <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke={cfg.color} strokeWidth="2.5" strokeLinecap="round">
          <line x1="1" y1="1" x2="11" y2="11" /><line x1="11" y1="1" x2="1" y2="11" />
        </svg>
      );
    }
    return (
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: cfg.color, display: "inline-block", flexShrink: 0 }} />
    );
  };

  return (
    <>
      <style>{`
        @keyframes statusSpin  { to { transform: rotate(360deg); } }
        @keyframes statusPulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:.4; transform:scale(1.3); } }
      `}</style>
      <span style={{
        display: "inline-flex", alignItems: "center", gap: 5,
        padding: "3px 9px", borderRadius: 20,
        background: cfg.bg, color: cfg.color,
        fontSize: 11, fontWeight: 700,
        fontFamily: "'Syne', sans-serif",
        whiteSpace: "nowrap",
      }}>
        {indicator()}
        {cfg.label}
      </span>
    </>
  );
};

export default ReceiptStatusBadge;