"use client";

import { useState } from "react";

const GOAL = 189000;
const RAISED = 0;

const IconHeart = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
);

const IconPhone = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
);

const IconShield = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
);

const IconUsers = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
);

const IconBook = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
);

const IconHand = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"/></svg>
);

const IconExternal = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
);

const IconShare = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
);

const IconCheck = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
);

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
        `Next step: Connect Stripe (see README).\n\n` +
        `Meanwhile you can donate directly at:\nhttps://www.sasmn.org/donate`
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
    <div className="min-h-screen bg-[#0f0a1f] text-white overflow-x-hidden">
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-[30%] right-[-15%] w-[500px] h-[500px] bg-violet-500/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-fuchsia-600/10 rounded-full blur-[90px]" />
      </div>

      {/* Crisis Banner */}
      <div className="relative z-50 bg-purple-950/90 backdrop-blur-md border-b border-purple-500/20 text-center py-3.5 px-4 text-sm md:text-base">
        <p className="font-medium tracking-wide text-purple-100">
          Need help right now?{" "}
          <a href="tel:2188280494" className="underline font-bold text-white hover:text-purple-200 transition">
            218-828-0494
          </a>{" "}
          or{" "}
          <a href="tel:18884580494" className="underline font-bold text-white hover:text-purple-200 transition">
            888-458-0494
          </a>{" "}
          <span className="text-purple-300/80">· 24/7 free & confidential</span>
        </p>
      </div>

      {/* Header */}
      <header className="relative z-40 sticky top-0 bg-[#0f0a1f]/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <IconHeart className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold tracking-tight text-white/95">Support SASMN</span>
          </div>
          <a
            href="https://www.sasmn.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-purple-200/80 hover:text-white flex items-center gap-1.5 font-medium transition"
          >
            Official site <IconExternal className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 md:pt-16 md:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-purple-200 text-xs font-semibold tracking-wider uppercase mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                  Community Fundraiser
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.12] tracking-tight">
                  Help keep critical support available for survivors in the Brainerd Lakes area
                </h1>
              </div>

              <p className="text-lg text-purple-100/80 leading-relaxed max-w-xl">
                Sexual Assault Services (SASMN) is one of only a handful of standalone crisis centers in Minnesota. They provide free, confidential 24/7 support for people affected by sexual violence.
              </p>

              <p className="text-purple-100/70 leading-relaxed max-w-xl">
                A funding shortfall of approximately <strong className="text-white">$189,000</strong> now threatens the level of services survivors rely on. Your gift helps keep the doors open and the crisis line answered.
              </p>

              {/* Quick impact */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                {[
                  { icon: IconPhone, title: "24/7 Crisis Line", desc: "Someone answers day or night" },
                  { icon: IconHand, title: "Advocacy", desc: "Medical & justice system support" },
                  { icon: IconUsers, title: "Healing", desc: "Counseling & support groups" },
                  { icon: IconBook, title: "Prevention", desc: "Education for safer communities" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3 p-3.5 rounded-2xl glass">
                    <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0">
                      <item.icon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">{item.title}</p>
                      <p className="text-xs text-purple-200/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Donation Card - Glass */}
            <div className="lg:col-span-5">
              <div className="glass-strong rounded-3xl p-6 sm:p-7 sticky top-24 shadow-2xl shadow-purple-900/40">
                <div className="mb-6">
                  <div className="flex items-end justify-between mb-3">
                    <div>
                      <p className="text-4xl font-bold text-white tracking-tight">
                        ${RAISED.toLocaleString()}
                      </p>
                      <p className="text-sm text-purple-200/60 mt-0.5">
                        raised of ${GOAL.toLocaleString()} goal
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-purple-300">{progress.toFixed(0)}%</p>
                      <p className="text-xs text-purple-200/40">funded</p>
                    </div>
                  </div>

                  <div className="h-3.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-violet-400 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${Math.max(progress, 2)}%` }}
                    />
                  </div>
                  <p className="text-xs text-purple-200/50 mt-2.5">
                    ${remaining.toLocaleString()} still needed to close the gap
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 mb-4">
                  {amounts.map((amt) => (
                    <button
                      key={amt}
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount("");
                      }}
                      className={`py-3 rounded-xl text-sm font-semibold transition-all ${
                        selectedAmount === amt && !customAmount
                          ? "bg-gradient-to-r from-purple-500 to-violet-500 text-white shadow-lg shadow-purple-500/30"
                          : "bg-white/5 text-purple-100 hover:bg-white/10 border border-white/10"
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-medium text-purple-200/50 mb-1.5 uppercase tracking-wide">
                    Custom amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-300/50 font-medium">$</span>
                    <input
                      type="number"
                      min="1"
                      placeholder="Other amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount(null);
                      }}
                      className="w-full pl-8 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400/40 focus:border-purple-400/50 transition text-white placeholder:text-purple-200/30"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2.5 mb-6 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={isMonthly}
                    onChange={(e) => setIsMonthly(e.target.checked)}
                    className="w-4 h-4 text-purple-500 rounded border-white/20 bg-white/5 focus:ring-purple-400"
                  />
                  <span className="text-sm text-purple-100/70 group-hover:text-purple-100 transition">
                    Make this a monthly gift
                  </span>
                </label>

                <button
                  onClick={handleDonate}
                  className="w-full bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-400 hover:to-violet-400 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50"
                >
                  <IconHeart className="w-5 h-5" />
                  Donate Now
                </button>

                <p className="text-[11px] text-purple-200/40 text-center mt-3.5 leading-relaxed">
                  Secure payment via Stripe. This is a community campaign supporting SASMN.
                </p>

                <div className="mt-5 pt-5 border-t border-white/10">
                  <button
                    onClick={copyLink}
                    className="w-full flex items-center justify-center gap-2 text-sm text-purple-200/60 hover:text-purple-100 transition font-medium"
                  >
                    {copied ? (
                      <>
                        <IconCheck className="w-4 h-4 text-purple-300" />
                        Link copied!
                      </>
                    ) : (
                      <>
                        <IconShare className="w-4 h-4" />
                        Share this campaign
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What your gift supports */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
              What your gift makes possible
            </h2>
            <p className="text-purple-200/60 max-w-lg mx-auto">
              Every dollar helps keep free, confidential services available when people need them most.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: IconPhone,
                title: "24/7 Crisis Line",
                desc: "Trained advocates answer the phone day or night so no one has to face this alone.",
              },
              {
                icon: IconHand,
                title: "Advocacy & Accompaniment",
                desc: "Someone walks with survivors through medical exams, reporting, and the justice system.",
              },
              {
                icon: IconUsers,
                title: "Healing Support",
                desc: "Counseling, support groups, and safety planning tailored to each person’s needs.",
              },
              {
                icon: IconBook,
                title: "Prevention Education",
                desc: "Teaching consent, healthy relationships, and how communities can prevent harm.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-purple-200/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Transparency */}
        <section className="border-y border-white/5">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 md:py-16">
            <div className="glass rounded-3xl p-8 md:p-10">
              <h2 className="font-serif text-2xl font-bold text-white mb-5 tracking-tight">About this campaign</h2>
              <div className="space-y-4 text-purple-100/70 leading-relaxed">
                <p>
                  This is an independent community fundraising effort created to support{" "}
                  <strong className="text-white">Sexual Assault Services (SASMN)</strong>, a 501(c)(3) nonprofit based in Brainerd, Minnesota (EIN 41-1643023).
                </p>
                <p>
                  The goal of <strong className="text-white">$189,000</strong> reflects a significant funding shortfall that puts continued operations and service levels at risk. Every dollar raised through this campaign is intended to be given to SASMN to help sustain their vital work.
                </p>
                <p>
                  <strong className="text-white">Important:</strong> This website is not operated by Sexual Assault Services. For official information, services, or to donate directly, please visit{" "}
                  <a href="https://www.sasmn.org" className="text-purple-300 underline underline-offset-2 hover:text-white transition" target="_blank" rel="noopener noreferrer">
                    sasmn.org
                  </a>.
                </p>
                <p className="text-sm text-purple-200/40 pt-2">
                  Tax deductibility depends on how funds are received. The cleanest path for donors is to give through the organization’s official channels or a properly structured Stripe Connected account under the nonprofit.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Get Help CTA */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-20 text-center">
          <div className="glass-strong rounded-3xl p-8 md:p-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 tracking-tight text-white">Need help right now?</h2>
            <p className="text-purple-100/70 mb-8 max-w-xl mx-auto leading-relaxed">
              Sexual Assault Services offers free, confidential support 24 hours a day. You do not have to report the assault to receive services.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:2188280494"
                className="inline-flex items-center justify-center gap-2.5 bg-white text-purple-900 font-semibold px-7 py-3.5 rounded-xl hover:bg-purple-50 transition shadow-lg shadow-white/10"
              >
                <IconPhone className="w-5 h-5" />
                218-828-0494
              </a>
              <a
                href="tel:18884580494"
                className="inline-flex items-center justify-center gap-2.5 bg-purple-500/30 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-purple-500/40 transition border border-purple-400/30"
              >
                <IconPhone className="w-5 h-5" />
                888-458-0494
              </a>
            </div>
            <p className="mt-6 text-sm text-purple-200/50">
              606 NW 5th Street, Suite B · Brainerd, MN 56401 ·{" "}
              <a href="mailto:info@sasmn.org" className="underline hover:text-purple-100 transition">info@sasmn.org</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 text-center text-sm text-purple-200/40">
          <p className="mb-1.5">
            Community campaign in support of Sexual Assault Services (SASMN) · EIN 41-1643023
          </p>
          <p>
            Official organization website:{" "}
            <a href="https://www.sasmn.org" className="text-purple-300/70 hover:text-purple-200 transition" target="_blank" rel="noopener noreferrer">
              sasmn.org
            </a>
          </p>
          <p className="mt-5 text-xs text-purple-200/30">
            Built with care for survivors and the people who support them.
          </p>
        </div>
      </footer>
    </div>
  );
}
