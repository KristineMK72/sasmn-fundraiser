"use client";

import { useState } from "react";

const GOAL = 189000;
const RAISED = 0;

function HeartIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function PhoneIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="20" height="20">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function ShareIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="16" height="16">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
    </svg>
  );
}

function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="16" height="16">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function Home() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState("");
  const [isMonthly, setIsMonthly] = useState(false);
  const [copied, setCopied] = useState(false);

  const progress = Math.min((RAISED / GOAL) * 100, 100);
  const remaining = Math.max(GOAL - RAISED, 0);
  const amounts = [25, 50, 100, 250, 500];

  const handleDonate = () => {
    const amount = customAmount ? Number(customAmount) : selectedAmount;
    if (!amount || amount < 1) {
      alert("Please enter a valid donation amount.");
      return;
    }
    alert(
      `Thank you for wanting to give $${amount}${isMonthly ? " monthly" : ""}.\n\n` +
        `Next step: Connect Stripe.\n\n` +
        `Meanwhile donate at: https://www.sasmn.org/donate`
    );
  };

  const copyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f0a1f", color: "white", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* Crisis Banner */}
      <div style={{ background: "rgba(88, 28, 135, 0.9)", textAlign: "center", padding: "12px 16px", fontSize: "14px", borderBottom: "1px solid rgba(168, 85, 247, 0.2)" }}>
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
      <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(15, 10, 31, 0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "14px 16px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #a855f7, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <HeartIcon className="w-5 h-5" />
            </div>
            <span style={{ fontWeight: 600, fontSize: 15 }}>Support SASMN</span>
          </div>
          <a href="https://www.sasmn.org" target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: "rgba(233, 213, 255, 0.8)", textDecoration: "none" }}>
            Official site →
          </a>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 16px 64px" }}>
        {/* Hero + Donation */}
        <div style={{ display: "grid", gap: 40, gridTemplateColumns: "1fr" }}>
          {/* Story */}
          <div>
            <div style={{ display: "inline-block", padding: "6px 12px", borderRadius: 999, background: "rgba(168, 85, 247, 0.15)", border: "1px solid rgba(168, 85, 247, 0.25)", fontSize: 11, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", color: "#c4b5fd", marginBottom: 20 }}>
              Community Fundraiser
            </div>

            <h1 style={{ fontSize: "clamp(28px, 6vw, 42px)", fontWeight: 700, lineHeight: 1.15, margin: "0 0 20px", letterSpacing: "-0.02em" }}>
              Help keep critical support available for survivors in the Brainerd Lakes area
            </h1>

            <p style={{ fontSize: 17, lineHeight: 1.6, color: "rgba(233, 213, 255, 0.8)", margin: "0 0 16px", maxWidth: 560 }}>
              Sexual Assault Services (SASMN) is one of only a handful of standalone crisis centers in Minnesota. They provide free, confidential 24/7 support for people affected by sexual violence.
            </p>

            <p style={{ fontSize: 16, lineHeight: 1.6, color: "rgba(233, 213, 255, 0.7)", margin: "0 0 28px", maxWidth: 560 }}>
              A funding shortfall of approximately <strong style={{ color: "white" }}>$189,000</strong> now threatens the level of services survivors rely on. Your gift helps keep the doors open and the crisis line answered.
            </p>

            {/* Impact grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { title: "24/7 Crisis Line", desc: "Someone answers day or night" },
                { title: "Advocacy", desc: "Medical & justice system support" },
                { title: "Healing Support", desc: "Counseling & support groups" },
                { title: "Prevention", desc: "Education for safer communities" },
              ].map((item) => (
                <div key={item.title} style={{ padding: "14px 16px", borderRadius: 16, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <p style={{ margin: "0 0 4px", fontWeight: 600, fontSize: 14 }}>{item.title}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "rgba(233, 213, 255, 0.55)" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Donation Card */}
          <div style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 24, padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 12 }}>
                <div>
                  <p style={{ fontSize: 36, fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>${RAISED.toLocaleString()}</p>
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

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
              {amounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => { setSelectedAmount(amt); setCustomAmount(""); }}
                  style={{
                    padding: "12px 8px",
                    borderRadius: 12,
                    fontSize: 14,
                    fontWeight: 600,
                    border: selectedAmount === amt && !customAmount ? "none" : "1px solid rgba(255,255,255,0.1)",
                    background: selectedAmount === amt && !customAmount ? "linear-gradient(135deg, #a855f7, #7c3aed)" : "rgba(255,255,255,0.05)",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  ${amt}
                </button>
              ))}
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "rgba(233, 213, 255, 0.5)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Custom amount
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(233, 213, 255, 0.4)" }}>$</span>
                <input
                  type="number"
                  min="1"
                  placeholder="Other amount"
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                  style={{
                    width: "100%",
                    padding: "12px 14px 12px 28px",
                    borderRadius: 12,
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.05)",
                    color: "white",
                    fontSize: 15,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, cursor: "pointer", fontSize: 14, color: "rgba(233, 213, 255, 0.7)" }}>
              <input
                type="checkbox"
                checked={isMonthly}
                onChange={(e) => setIsMonthly(e.target.checked)}
                style={{ width: 16, height: 16 }}
              />
              Make this a monthly gift
            </label>

            <button
              onClick={handleDonate}
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: 14,
                border: "none",
                background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                color: "white",
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: "0 8px 24px rgba(168, 85, 247, 0.3)",
              }}
            >
              <HeartIcon /> Donate Now
            </button>

            <p style={{ fontSize: 11, color: "rgba(233, 213, 255, 0.4)", textAlign: "center", margin: "12px 0 0" }}>
              Secure payment via Stripe · Community campaign supporting SASMN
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
        </div>

        {/* Transparency */}
        <div style={{ marginTop: 56, padding: 28, borderRadius: 24, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 16px" }}>About this campaign</h2>
          <div style={{ fontSize: 15, lineHeight: 1.65, color: "rgba(233, 213, 255, 0.7)" }}>
            <p style={{ margin: "0 0 12px" }}>
              This is an independent community fundraising effort supporting <strong style={{ color: "white" }}>Sexual Assault Services (SASMN)</strong>, a 501(c)(3) nonprofit in Brainerd, Minnesota (EIN 41-1643023).
            </p>
            <p style={{ margin: "0 0 12px" }}>
              The goal of <strong style={{ color: "white" }}>$189,000</strong> reflects a significant funding shortfall. Every dollar raised is intended to be given to SASMN.
            </p>
            <p style={{ margin: "0 0 12px" }}>
              <strong style={{ color: "white" }}>Important:</strong> This site is not operated by Sexual Assault Services. Official site:{" "}
              <a href="https://www.sasmn.org" target="_blank" rel="noopener noreferrer" style={{ color: "#c4b5fd" }}>sasmn.org</a>
            </p>
          </div>
        </div>

        {/* Get Help */}
        <div style={{ marginTop: 40, padding: 32, borderRadius: 24, background: "rgba(168, 85, 247, 0.12)", border: "1px solid rgba(168, 85, 247, 0.2)", textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 12px" }}>Need help right now?</h2>
          <p style={{ fontSize: 15, color: "rgba(233, 213, 255, 0.7)", margin: "0 0 24px", maxWidth: 420, marginLeft: "auto", marginRight: "auto" }}>
            Free, confidential support 24 hours a day. You do not have to report to receive services.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
            <a href="tel:2188280494" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "white", color: "#4c1d95", fontWeight: 600, padding: "14px 28px", borderRadius: 12, textDecoration: "none", fontSize: 15 }}>
              <PhoneIcon /> 218-828-0494
            </a>
            <a href="tel:18884580494" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(168, 85, 247, 0.25)", color: "white", fontWeight: 600, padding: "14px 28px", borderRadius: 12, textDecoration: "none", fontSize: 15, border: "1px solid rgba(168, 85, 247, 0.3)" }}>
              <PhoneIcon /> 888-458-0494
            </a>
          </div>
          <p style={{ fontSize: 13, color: "rgba(233, 213, 255, 0.45)", margin: "20px 0 0" }}>
            606 NW 5th Street, Suite B · Brainerd, MN 56401
          </p>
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
