"use client";

import { useState } from "react";

// Campaign goal
const GOAL = 189000;
const RAISED = 0; // Update this number as donations come in

// Simple inline icons (no external dependency)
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
    // PLACEHOLDER – replace with real Stripe Payment Link or Checkout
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
    <div className="min-h-screen bg-stone-50">
      {/* Crisis Banner – always first */}
      <div className="bg-teal-800 text-white text-center py-3 px-4 text-sm md:text-base">
        <p className="font-medium">
          If you or someone you know needs help right now:{" "}
          <a href="tel:2188280494" className="underline font-bold hover:text-teal-100">
            Call 218-828-0494
          </a>{" "}
          or{" "}
          <a href="tel:18884580494" className="underline font-bold hover:text-teal-100">
            888-458-0494
          </a>{" "}
          (24/7, free & confidential)
        </p>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <IconHeart className="w-6 h-6 text-teal-600" />
            <span className="font-semibold text-stone-800">Support SASMN</span>
          </div>
          <a
            href="https://www.sasmn.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-teal-700 hover:text-teal-900 flex items-center gap-1"
          >
            Official website <IconExternal />
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <div className="grid md:grid-cols-5 gap-8 mb-16">
          {/* Story column */}
          <div className="md:col-span-3 space-y-6">
            <div>
              <p className="text-sm font-medium text-teal-700 mb-2 uppercase tracking-wide">
                Community Fundraiser
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
                Help keep Sexual Assault Services open for survivors in the Brainerd Lakes area
              </h1>
            </div>

            <p className="text-lg text-stone-700 leading-relaxed">
              Sexual Assault Services (SASMN) provides free, confidential 24/7 crisis support,
              advocacy, and healing resources for people affected by sexual violence in Crow Wing
              County and surrounding communities. They are one of only a handful of standalone
              sexual assault crisis centers in Minnesota.
            </p>

            <p className="text-stone-700 leading-relaxed">
              This year a critical funding shortfall of approximately{" "}
              <strong>$189,000</strong> threatens their ability to maintain the level of services
              survivors rely on. Without these dollars, response times, advocacy capacity, and
              essential programs are at risk.
            </p>

            <div className="bg-teal-50 border border-teal-100 rounded-xl p-5">
              <h2 className="font-semibold text-teal-900 mb-3 flex items-center gap-2">
                <IconShield className="w-5 h-5" />
                What SASMN provides
              </h2>
              <ul className="space-y-2 text-stone-700">
                <li className="flex gap-2">
                  <IconCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <span>24/7 crisis intervention and emotional support — no one has to face this alone</span>
                </li>
                <li className="flex gap-2">
                  <IconCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <span>Accompaniment for medical forensic exams (SANE) and through the justice system</span>
                </li>
                <li className="flex gap-2">
                  <IconCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <span>Trauma-informed counseling, support groups, and safety planning</span>
                </li>
                <li className="flex gap-2">
                  <IconCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <span>Prevention education and community training on consent and healthy relationships</span>
                </li>
              </ul>
            </div>

            <p className="text-stone-600 text-sm">
              Services are free and available to people of all genders, ages, and backgrounds.
              You do not have to report to police to receive support.
            </p>
          </div>

          {/* Donation card */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-6 sticky top-24">
              <div className="mb-5">
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <p className="text-3xl font-bold text-stone-900">
                      ${RAISED.toLocaleString()}
                    </p>
                    <p className="text-sm text-stone-500">
                      raised of ${GOAL.toLocaleString()} goal
                    </p>
                  </div>
                  <p className="text-sm font-medium text-teal-700">{progress.toFixed(0)}%</p>
                </div>
                <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-600 rounded-full transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-stone-500 mt-2">
                  ${remaining.toLocaleString()} still needed
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {amounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount("");
                    }}
                    className={`py-2.5 rounded-lg text-sm font-medium transition ${
                      selectedAmount === amt && !customAmount
                        ? "bg-teal-600 text-white"
                        : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Custom amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">$</span>
                  <input
                    type="number"
                    min="1"
                    placeholder="Other"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    className="w-full pl-7 pr-3 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 mb-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isMonthly}
                  onChange={(e) => setIsMonthly(e.target.checked)}
                  className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                />
                <span className="text-sm text-stone-700">Make this a monthly gift</span>
              </label>

              <button
                onClick={handleDonate}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2"
              >
                <IconHeart className="w-5 h-5" />
                Donate Now
              </button>

              <p className="text-xs text-stone-500 text-center mt-3">
                Secure payment via Stripe. This is a community campaign supporting SASMN.
              </p>

              <div className="mt-5 pt-5 border-t border-stone-100">
                <button
                  onClick={copyLink}
                  className="w-full flex items-center justify-center gap-2 text-sm text-stone-600 hover:text-teal-700 transition"
                >
                  {copied ? (
                    <>
                      <IconCheck className="w-4 h-4 text-teal-600" />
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

        {/* Impact cards */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-stone-900 mb-6 text-center">
            Why this matters in our community
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: IconPhone, title: "24/7 Crisis Line", desc: "Someone answers when survivors need support most — day or night." },
              { icon: IconHand, title: "Advocacy & Accompaniment", desc: "Trained advocates walk with survivors through medical exams and the justice system." },
              { icon: IconUsers, title: "Healing Support", desc: "Counseling, support groups, and resources tailored to survivors and loved ones." },
              { icon: IconBook, title: "Prevention Education", desc: "Teaching consent, healthy relationships, and how communities can prevent harm." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl border border-stone-200 p-5 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-50 text-teal-700 mb-3">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-stone-900 mb-1">{item.title}</h3>
                <p className="text-sm text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Transparency */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 mb-12">
          <h2 className="text-xl font-bold text-stone-900 mb-3">About this campaign</h2>
          <div className="space-y-3 text-stone-700">
            <p>
              This is an independent community fundraising effort created to support{" "}
              <strong>Sexual Assault Services (SASMN)</strong>, a 501(c)(3) nonprofit based in
              Brainerd, Minnesota (EIN 41-1643023).
            </p>
            <p>
              The goal of <strong>$189,000</strong> reflects a significant funding shortfall that
              puts continued operations and service levels at risk. Every dollar raised through this
              campaign is intended to be given to SASMN to help sustain their vital work.
            </p>
            <p>
              <strong>Important:</strong> This website is not operated by Sexual Assault Services.
              For official information, services, or to donate directly, please visit{" "}
              <a href="https://www.sasmn.org" className="text-teal-700 underline" target="_blank" rel="noopener noreferrer">
                sasmn.org
              </a>.
            </p>
            <p className="text-sm text-stone-500">
              Tax deductibility depends on how funds are received. The cleanest path for donors is
              to give through the organization’s official channels or a properly structured Stripe
              Connected account under the nonprofit.
            </p>
          </div>
        </section>

        {/* Get Help CTA */}
        <section className="bg-teal-900 text-white rounded-2xl p-6 md:p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Need help right now?</h2>
          <p className="mb-5 text-teal-100 max-w-xl mx-auto">
            Sexual Assault Services offers free, confidential support 24 hours a day. You do not
            have to report the assault to receive services.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:2188280494"
              className="inline-flex items-center justify-center gap-2 bg-white text-teal-900 font-semibold px-6 py-3 rounded-xl hover:bg-teal-50 transition"
            >
              <IconPhone className="w-5 h-5" />
              218-828-0494
            </a>
            <a
              href="tel:18884580494"
              className="inline-flex items-center justify-center gap-2 bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl hover:bg-teal-600 transition"
            >
              <IconPhone className="w-5 h-5" />
              888-458-0494 (Toll-free)
            </a>
          </div>
          <p className="mt-4 text-sm text-teal-200">
            606 NW 5th Street, Suite B · Brainerd, MN 56401 ·{" "}
            <a href="mailto:info@sasmn.org" className="underline">info@sasmn.org</a>
          </p>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white mt-12">
        <div className="max-w-5xl mx-auto px-4 py-8 text-center text-sm text-stone-500">
          <p className="mb-2">
            Community campaign in support of Sexual Assault Services (SASMN) · EIN 41-1643023
          </p>
          <p>
            Official organization website:{" "}
            <a href="https://www.sasmn.org" className="text-teal-700 hover:underline" target="_blank" rel="noopener noreferrer">
              sasmn.org
            </a>
          </p>
          <p className="mt-4 text-xs">
            Built with care for survivors and the people who support them.
          </p>
        </div>
      </footer>
    </div>
  );
}
