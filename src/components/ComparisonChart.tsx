"use client";

import { useState } from "react";

const ROWS = [
  {
    category: "Primary Focus",
    sasmn: "Sexual assault, sexual abuse & exploitation",
    rsa: "Relationship abuse / domestic violence",
    highlight: true,
  },
  {
    category: "Core Mission",
    sasmn: "Hope, healing & empowerment for survivors of sexual violence",
    rsa: "Safety & empowerment for people exposed to relationship abuse",
    highlight: false,
  },
  {
    category: "24/7 Crisis Line",
    sasmn: "Yes — specialized sexual assault line",
    rsa: "Yes — domestic violence focused",
    highlight: false,
  },
  {
    category: "Emergency Shelter",
    sasmn: "No (advocacy & support focused)",
    rsa: "Yes — only 24-hr DV shelter in Region 5+",
    highlight: true,
  },
  {
    category: "Supervised Visitation / Safe Exchanges",
    sasmn: "No",
    rsa: "Yes — Alex & Brandon Child Safety Center",
    highlight: true,
  },
  {
    category: "Medical / SANE Advocacy",
    sasmn: "Yes — forensic exam accompaniment & SANE support",
    rsa: "Limited / not primary focus",
    highlight: true,
  },
  {
    category: "Legal Advocacy",
    sasmn: "Strong — police, court, OFP/HRO for sexual violence",
    rsa: "Strong — protective orders for domestic violence",
    highlight: false,
  },
  {
    category: "Support Groups",
    sasmn: "Adolescent & adult sexual assault survivors",
    rsa: "Domestic violence support groups",
    highlight: false,
  },
  {
    category: "What Makes Them Unique",
    sasmn: "One of only a handful of dedicated sexual assault programs in Minnesota",
    rsa: "Sole 24-hour domestic violence shelter + child safety center for the region",
    highlight: true,
  },
];

export default function ComparisonChart() {
  const [activeTab, setActiveTab] = useState<"compare" | "why">("compare");
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section style={{ marginTop: 8 }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 10px" }}>
          SASMN is not the same as Relationship Safety Alliance
        </h2>
        <p style={{ fontSize: 15, color: "rgba(233, 213, 255, 0.75)", maxWidth: 560, margin: "0 auto", lineHeight: 1.6 }}>
          Both organizations serve the Brainerd Lakes area and both are vital. They address different needs. SASMN is the specialized sexual assault program that deserves dedicated support.
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
        <button
          onClick={() => setActiveTab("compare")}
          style={{
            padding: "10px 20px",
            borderRadius: 999,
            border: "none",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            background: activeTab === "compare" ? "linear-gradient(135deg, #a855f7, #7c3aed)" : "rgba(255,255,255,0.08)",
            color: "white",
          }}
        >
          Side-by-Side Comparison
        </button>
        <button
          onClick={() => setActiveTab("why")}
          style={{
            padding: "10px 20px",
            borderRadius: 999,
            border: "none",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            background: activeTab === "why" ? "linear-gradient(135deg, #a855f7, #7c3aed)" : "rgba(255,255,255,0.08)",
            color: "white",
          }}
        >
          Why SASMN Needs Funding
        </button>
      </div>

      {activeTab === "compare" && (
        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 20,
            overflow: "hidden",
          }}
        >
          {/* Header row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 1.4fr 1.4fr",
              gap: 0,
              background: "rgba(168, 85, 247, 0.15)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              padding: "14px 16px",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              color: "#c4b5fd",
            }}
          >
            <div>Category</div>
            <div style={{ color: "#e9d5ff" }}>SASMN (Sexual Assault Services)</div>
            <div>Relationship Safety Alliance</div>
          </div>

          {ROWS.map((row, i) => (
            <div
              key={row.category}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "grid",
                gridTemplateColumns: "1.1fr 1.4fr 1.4fr",
                gap: 0,
                padding: "16px",
                borderBottom: i < ROWS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                background:
                  hovered === i
                    ? "rgba(168, 85, 247, 0.12)"
                    : row.highlight
                    ? "rgba(168, 85, 247, 0.05)"
                    : "transparent",
                transition: "background 0.2s ease",
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e9d5ff", paddingRight: 8 }}>
                {row.category}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: row.highlight ? "#f5f3ff" : "rgba(233, 213, 255, 0.9)",
                  fontWeight: row.highlight ? 600 : 400,
                  paddingRight: 12,
                  lineHeight: 1.45,
                }}
              >
                {row.sasmn}
              </div>
              <div style={{ fontSize: 14, color: "rgba(233, 213, 255, 0.7)", lineHeight: 1.45 }}>
                {row.rsa}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "why" && (
        <div
          style={{
            background: "rgba(168, 85, 247, 0.1)",
            border: "1px solid rgba(168, 85, 247, 0.25)",
            borderRadius: 20,
            padding: "28px 24px",
          }}
        >
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 16px", color: "#e9d5ff" }}>
            Why SASMN specifically deserves funding
          </h3>
          <ul style={{ margin: 0, paddingLeft: 20, color: "rgba(233, 213, 255, 0.85)", fontSize: 15, lineHeight: 1.7 }}>
            <li style={{ marginBottom: 12 }}>
              <strong style={{ color: "white" }}>It is the dedicated sexual assault program</strong> for Crow Wing County and the Brainerd Lakes area. RSA is the domestic violence shelter — different mission, different expertise.
            </li>
            <li style={{ marginBottom: 12 }}>
              SASMN provides specialized services RSA does not primarily offer: SANE/forensic exam accompaniment, sexual-assault-specific advocacy, and survivor support groups focused on sexual violence.
            </li>
            <li style={{ marginBottom: 12 }}>
              Sexual assault programs are often underfunded relative to domestic violence shelters. When SASMN loses capacity, local hospitals, law enforcement, and survivors lose a hard-to-replace specialized resource.
            </li>
            <li style={{ marginBottom: 0 }}>
              Supporting SASMN does not replace the need for RSA. Both organizations are essential. This campaign is about keeping the specialized sexual assault lifeline open.
            </li>
          </ul>
        </div>
      )}

      <p style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "rgba(233, 213, 255, 0.5)" }}>
        Both organizations do important work. This comparison shows they are complementary — not interchangeable.
      </p>
    </section>
  );
}
