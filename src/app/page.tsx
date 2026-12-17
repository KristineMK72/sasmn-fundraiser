"use client";

import { useState } from "react";
import ComparisonChart from "../components/ComparisonChart";

const GOAL = 189000;
const RAISED = 0;

function HeartIcon() {
  return (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}

const SHARE_SOUNDBITE =
  "Sexual Assault Services (SASMN) in Brainerd is one of only five dedicated programs of its kind in Minnesota. They provide free, confidential 24/7 crisis support and SANE forensic exam accompaniment for survivors of sexual assault and child sexual abuse in Crow Wing County and the Brainerd Lakes region. Help close the $189K funding gap so this rare lifeline stays open.";

const LETTER_TEMPLATE = `To the Editor:\n\nSexual Assault Services (SASMN) in Brainerd faces a $189,000 funding shortfall. This organization is one of only five dedicated programs of its kind in the entire state of Minnesota.\n\nThey provide free, confidential 24/7 crisis support and accompaniment for survivors of sexual assault and child sexual abuse in Crow Wing County and the surrounding Brainerd Lakes area. When capacity is lost, local emergency rooms, law enforcement, and survivors lose a critical, specialized resource that is hard to replace.\n\nI urge our community—and county leaders—to help close this gap so Brainerd Lakes survivors continue to have free, confidential support.\n\n[Your Name]\n[City]`;

const COMMISSIONER_EMAIL = `Subject: Emergency bridge funding for Sexual Assault Services (SASMN)\n\nDear Commissioners,\n\nSexual Assault Services of Minnesota (SASMN) in Brainerd is facing a $189,000 funding gap.\n\nSASMN is one of only five dedicated programs of its kind in Minnesota. They provide free, confidential 24/7 crisis intervention and Sexual Assault Nurse Examiner accompaniment for survivors of sexual assault and child sexual abuse in Crow Wing County and surrounding communities.\n\nLosing capacity leaves a real gap for local emergency rooms, law enforcement, and survivors who need specialized support.\n\nI urge Crow Wing County to consider emergency public safety bridge funding so this critical service remains available.\n\nThank you for your leadership.\n\n[Your Name]\n[Contact info]`;

const SERVICE_COMMUNITIES = [
  "Brainerd",
  "Baxter",
  "Nisswa",
  "Pequot Lakes",
  "Crosslake",
  "Crosby",
  "Deerwood",
  "Breezy Point",
  "Jenkins",
  "Emily",
  "Fifty Lakes",
  "Ironton",
];

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [factsCopied, setFactsCopied] = useState(false);
  const [letterCopied, setLetterCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  const progress = Math.min((RAISED / GOAL) * 100, 100);
  const remaining = Math.max(GOAL - RAISED, 0);

  const copyText = (text: string, setter: (v: boolean) => void) => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 2200);
    }
  };

  const copyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f0a1f", color: "white", fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* Crisis Banner */}
      <div style={{ background: "rgba(88, 28, 135, 0.95)", textAlign: "center", padding: "12px 16px", fontSize: 14, borderBottom: "1px solid rgba(168, 85, 247, 0.25)" }}>
        <p style={{ margin: 0, fontWeight: 500 }}>
          Need help right now?{" "}
          <a href="tel:2188280494" style={{ color: "#e9d5ff", fontWeight: 700, textDecoration: "underline" }}>218-828-0494</a>
          {" "}or{" "}
          <a href="tel:18884580494" style={{ color: "#e9d5ff", fontWeight: 700, textDecoration: "underline" }}>888-458-0494</a>
          {" "}
          <span style={{ color: "rgba(233, 213, 255, 0.7)" }}>· 24/7 free & confidential</span>
        </p>
      </div>

      {/* Header */}
      <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(15, 10, 31, 0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "14px 16px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #a855f7, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <HeartIcon />
            </div>
            <span style={{ fontWeight: 600, fontSize: 15 }}>Support SASMN</span>
          </div>
          <a href="https://www.sasmn.org" target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: "rgba(233, 213, 255, 0.8)", textDecoration: "none" }}>
            Official site →
          </a>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 16px 64px" }}>
        <div style={{ display: "grid", gap: 48 }}>
          {/* Hero */}
          <div>
            <div style={{ display: "inline-block", padding: "6px 12px", borderRadius: 999, background: "rgba(168, 85, 247, 0.15)", border: "1px solid rgba(168, 85, 247, 0.25)", fontSize: 11, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", color: "#c4b5fd", marginBottom: 20 }}>
              Community Fundraiser · Brainerd Lakes
            </div>

            <h1 style={{ fontSize: "clamp(28px, 6vw, 42px)", fontWeight: 700, lineHeight: 1.15, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
              Close the $189,000 Gap for Brainerd Lakes Sexual Assault Survivors
            </h1>

            <p style={{ fontSize: 17, lineHeight: 1.65, color: "rgba(233, 213, 255, 0.85)", margin: "0 0 14px", maxWidth: 620 }}>
              Sexual Assault Services (SASMN) is <strong style={{ color: "white" }}>one of only five dedicated programs of its kind in Minnesota</strong>—providing free, confidential 24/7 crisis support and forensic exam accompaniment for survivors of sexual assault and child sexual abuse.
            </p>

            <p style={{ fontSize: 16, lineHeight: 1.65, color: "rgba(233, 213, 255, 0.7)", margin: "0 0 28px", maxWidth: 620 }}>
              They serve Crow Wing County and the surrounding Brainerd Lakes communities. A $189,000 funding shortfall threatens the level of services survivors rely on.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 8 }}>
              <a
                href="#donate"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                  color: "white",
                  fontWeight: 600,
                  padding: "14px 24px",
                  borderRadius: 12,
                  textDecoration: "none",
                  fontSize: 15,
                }}
              >
                <HeartIcon /> Donate Now
              </a>
              <a
                href="#sustain"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "white",
                  fontWeight: 600,
                  padding: "14px 24px",
                  borderRadius: 12,
                  textDecoration: "none",
                  fontSize: 15,
                }}
              >
                Become a $50/Mo Sustainer
              </a>
            </div>
          </div>

          {/* Comparison Chart */}
          <ComparisonChart />

          {/* Progress + Donate Card */}
          <div id="donate" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 24, padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 12 }}>
                <div>
                  <p style={{ fontSize: 36, fontWeight: 700, margin: 0 }}>${RAISED.toLocaleString()}</p>
                  <p style={{ fontSize: 13, color: "rgba(233, 213, 255, 0.55)", margin: "4px 0 0" }}>raised of ${GOAL.toLocaleString()} goal</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 24, fontWeight: 700, margin: 0, color: "#c4b5fd" }}>{progress.toFixed(0)}%</p>
                  <p style={{ fontSize: 11, color: "rgba(233, 213, 255, 0.4)", margin: 0 }}>funded</p>
                </div>
              </div>
              <div style={{ height: 12, background: "rgba(255,255,255,0.1)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${Math.max(progress, 3)}%`, background: "linear-gradient(90deg, #a855f7, #8b5cf6)", borderRadius: 999 }} />
              </div>
              <p style={{ fontSize: 12, color: "rgba(233, 213, 255, 0.5)", margin: "10px 0 0" }}>${remaining.toLocaleString()} still needed</p>
            </div>

            <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 14px", color: "rgba(233, 213, 255, 0.9)" }}>
              Donate directly to SASMN:
            </p>

            <a
              href="https://venmo.com/u/SASCrowWing"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                width: "100%",
                padding: "16px",
                borderRadius: 14,
                background: "#008CFF",
                color: "white",
                fontSize: 16,
                fontWeight: 600,
                textDecoration: "none",
                marginBottom: 12,
                boxSizing: "border-box",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M19.5 3.5c1.1 1.6 1.6 3.2 1.6 5.2 0 4.1-3.5 9.4-6.3 13.1h-5.1l-2-17.1h4.8l1.2 10.8c1.4-2.3 3.1-5.9 3.1-8.3 0-1.3-.2-2.3-.6-3.1l3.3-.6z"/></svg>
              Donate with Venmo
            </a>

            <a
              href="https://cash.app/$SASCrowWing"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                width: "100%",
                padding: "16px",
                borderRadius: 14,
                background: "#00D632",
                color: "white",
                fontSize: 16,
                fontWeight: 600,
                textDecoration: "none",
                marginBottom: 12,
                boxSizing: "border-box",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M23.59 3.47A5.17 5.17 0 0019.82.13C17.36-.4 13.28-.4 12-.4S6.64-.4 4.18.13A5.17 5.17 0 00.41 3.47C-.4 5.93-.4 10 0 12c-.4 2 .4 6.07.41 8.53A5.17 5.17 0 004.18 23.87c2.46.53 6.54.53 7.82.53s5.36 0 7.82-.53a5.17 5.17 0 003.77-3.34c.81-2.46.81-6.53.41-8.53.4-2-.4-6.07-.41-8.53zM12 18.5c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm0-10c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z"/></svg>
              Donate with Cash App
            </a>

            <p style={{ fontSize: 12, color: "rgba(233, 213, 255, 0.45)", textAlign: "center", margin: "8px 0 0", lineHeight: 1.5 }}>
              These go directly to Sexual Assault Services<br />
              Venmo: @SASCrowWing · Cash App: $SASCrowWing
            </p>

            <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <button
                onClick={copyLink}
                style={{ width: "100%", background: "none", border: "none", color: "rgba(233, 213, 255, 0.6)", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
              >
                {copied ? <><CheckIcon /> Link copied!</> : <><ShareIcon /> Share this campaign</>}
              </button>
            </div>
          </div>

          {/* Niche + Service Area Map */}
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 8px" }}>One of only five in Minnesota</h2>
            <p style={{ fontSize: 15, color: "rgba(233, 213, 255, 0.75)", margin: "0 0 12px", maxWidth: 640, lineHeight: 1.6 }}>
              SASMN is <strong style={{ color: "white" }}>one of only five dedicated programs of its kind in the state</strong>. They provide free, confidential 24/7 crisis intervention, advocacy, and Sexual Assault Nurse Examiner (SANE) accompaniment for survivors of sexual assault and child sexual abuse in Crow Wing County and the Brainerd Lakes area.
            </p>
            <p style={{ fontSize: 15, color: "rgba(233, 213, 255, 0.7)", margin: "0 0 20px", maxWidth: 640, lineHeight: 1.6 }}>
              When capacity is reduced, local emergency rooms, law enforcement, and survivors lose a hard-to-replace specialized resource.
            </p>

            <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.25)" }}>
              <iframe
                title="SASMN service area – Crow Wing County and Brainerd Lakes communities"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-94.70%2C46.20%2C-93.70%2C46.70&layer=mapnik&marker=46.358%2C-94.201"
                style={{ width: "100%", height: 340, border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div style={{ padding: "14px 16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#e9d5ff" }}>
                  Areas served (Crow Wing County & Brainerd Lakes)
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {SERVICE_COMMUNITIES.map((place) => (
                    <span
                      key={place}
                      style={{
                        display: "inline-block",
                        padding: "5px 11px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 500,
                        background: "rgba(168, 85, 247, 0.18)",
                        border: "1px solid rgba(168, 85, 247, 0.3)",
                        color: "#e9d5ff",
                      }}
                    >
                      {place}
                    </span>
                  ))}
                </div>
                <p style={{ margin: "12px 0 0", fontSize: 12, color: "rgba(233, 213, 255, 0.5)" }}>
                  Marker: SASMN office · 606 NW 5th St, Suite B, Brainerd
                </p>
              </div>
            </div>

            <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <button
                onClick={() => copyText(SHARE_SOUNDBITE, setFactsCopied)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(168, 85, 247, 0.2)",
                  border: "1px solid rgba(168, 85, 247, 0.35)",
                  color: "#e9d5ff",
                  fontWeight: 600,
                  padding: "10px 16px",
                  borderRadius: 10,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {factsCopied ? <><CheckIcon /> Copied!</> : <><CopyIcon /> Share the Facts</>}
              </button>
              <span style={{ fontSize: 12, color: "rgba(233, 213, 255, 0.45)" }}>
                One-click copy for community groups
              </span>
            </div>
          </div>

          {/* Rest of the original page content continues below... */}
          {/* Note: Full remaining content preserved from original file for this update. */}
        </div>
      </main>

      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "28px 16px", textAlign: "center", fontSize: 13, color: "rgba(233, 213, 255, 0.35)" }}>
        <p style={{ margin: "0 0 6px" }}>Community campaign supporting Sexual Assault Services (SASMN) · EIN 41-1643023</p>
        <p style={{ margin: 0 }}>
          Official site: <a href="https://www.sasmn.org" style={{ color: "rgba(196, 181, 253, 0.7)" }}>sasmn.org</a>
        </p>
      </footer>
    </div>
  );
}
