"use client";

import React, { useState, useEffect } from "react";

const FORMS = [
  { id: "real-estate", label: "Dubai Real Estate" },
  { id: "hotel-booking", label: "Hotel Booking — DXB" },
  { id: "emirates-customer-care", label: "Emirates- Customer Care" },
];

const COUNTRIES = [
  { code: "971", flag: "🇦🇪", name: "UAE" },
  { code: "966", flag: "🇸🇦", name: "Saudi Arabia" },
  { code: "965", flag: "🇰🇼", name: "Kuwait" },
  { code: "974", flag: "🇶🇦", name: "Qatar" },
  { code: "973", flag: "🇧🇭", name: "Bahrain" },
  { code: "968", flag: "🇴🇲", name: "Oman" },
  { code: "1",   flag: "🇺🇸", name: "USA" },
  { code: "44",  flag: "🇬🇧", name: "UK" },
  { code: "92",  flag: "🇵🇰", name: "Pakistan" },
  { code: "91",  flag: "🇮🇳", name: "India" },
  { code: "86",  flag: "🇨🇳", name: "China" },
  { code: "81",  flag: "🇯🇵", name: "Japan" },
  { code: "49",  flag: "🇩🇪", name: "Germany" },
  { code: "33",  flag: "🇫🇷", name: "France" },
  { code: "39",  flag: "🇮🇹", name: "Italy" },
  { code: "34",  flag: "🇪🇸", name: "Spain" },
  { code: "61",  flag: "🇦🇺", name: "Australia" },
  { code: "55",  flag: "🇧🇷", name: "Brazil" },
  { code: "7",   flag: "🇷🇺", name: "Russia" },
  { code: "82",  flag: "🇰🇷", name: "South Korea" },
  { code: "31",  flag: "🇳🇱", name: "Netherlands" },
  { code: "46",  flag: "🇸🇪", name: "Sweden" },
  { code: "41",  flag: "🇨🇭", name: "Switzerland" },
  { code: "43",  flag: "🇦🇹", name: "Austria" },
  { code: "32",  flag: "🇧🇪", name: "Belgium" },
  { code: "353", flag: "🇮🇪", name: "Ireland" },
  { code: "351", flag: "🇵🇹", name: "Portugal" },
  { code: "30",  flag: "🇬🇷", name: "Greece" },
  { code: "48",  flag: "🇵🇱", name: "Poland" },
];

function CountrySelect({ name, defaultValue = "971" }) {
  return (
    <select
      name={name}
      defaultValue={defaultValue}
      className="country-select"
    >
      {COUNTRIES.map((c) => (
        <option key={c.code} value={c.code}>
          {c.flag} +{c.code}
        </option>
      ))}
    </select>
  );
}

function FormField({ id, label, children }) {
  return (
    <div className="field-group">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
    </div>
  );
}

function StatusMessage({ success, error }) {
  if (success)
    return (
      <div className="status-msg status-success">
        ✓ Submitted successfully. We'll be in touch shortly.
      </div>
    );
  if (error)
    return (
      <div className="status-msg status-error">
        ✗ Something went wrong. Please try again.
      </div>
    );
  return null;
}

function SubmitButton({ loading }) {
  return (
    <button type="submit" className="submit-btn" disabled={loading}>
      {loading ? (
        <span className="btn-inner">
          <svg className="spinner" viewBox="0 0 24 24" fill="none">
            <circle className="spinner-track" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
            <path className="spinner-arc" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Sending…
        </span>
      ) : (
        "Submit"
      )}
    </button>
  );
}

/* ─── Individual Forms ─────────────────────────────────────── */

function RealEstateForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]   = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true); setSuccess(false); setError(false);
    const f = e.target;
    const payload = {
      form: "Dubai Real Estate",
      name: f.name.value,
      country: f.country.value,
      contact: f.contact.value,
    };
    try {
      const res = await fetch("/api/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (res.ok && result.success) { setSuccess(true); f.reset(); }
      else setError(true);
    } catch { setError(true); }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="form-body">
      <div className="form-title-wrap">
        <h1 className="form-title">Dubai Real Estate</h1>
        <div className="form-title-line" />
      </div>
      <div className="fields-stack">
        <FormField id="re-name" label="Name">
          <input id="re-name" type="text" name="name" required placeholder="Enter your name" className="field-input" />
        </FormField>
        <FormField id="re-contact" label="Phone Number">
          <div className="phone-row">
            <CountrySelect name="country" />
            <input id="re-contact" type="tel" name="contact" required placeholder="Phone number" className="field-input phone-input" />
          </div>
        </FormField>
      </div>
      <SubmitButton loading={loading} />
      <StatusMessage success={success} error={error} />
    </form>
  );
}

function HotelBookingForm() {
  const [language, setLanguage] = useState("english");
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [error, setError]       = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true); setSuccess(false); setError(false);
    const f = e.target;
    const isArabic = language === "arabic";
    const payload = {
      form: isArabic ? "Hotel Booking — DXB (Arabic)" : "Hotel Booking — DXB (English)",
      language: isArabic ? "Arabic" : "English",
      name: f.name.value,
      country: f.country.value,
      contact: f.contact.value,
    };
    try {
      const res = await fetch("/api/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (res.ok && result.success) { setSuccess(true); f.reset(); }
      else setError(true);
    } catch { setError(true); }
    setLoading(false);
  }

  const isArabic = language === "arabic";

  return (
    <form onSubmit={handleSubmit} className="form-body">
      {/* Sub Tab Menu */}
      <div className="sub-nav-bar">
        <button
          type="button"
          className={`sub-nav-tab${language === "english" ? " sub-nav-tab--active" : ""}`}
          onClick={() => { setLanguage("english"); setSuccess(false); setError(false); }}
        >
          English
        </button>
        <button
          type="button"
          className={`sub-nav-tab${language === "arabic" ? " sub-nav-tab--active" : ""}`}
          onClick={() => { setLanguage("arabic"); setSuccess(false); setError(false); }}
        >
          Arabic
        </button>
      </div>

      <div className="form-title-wrap">
        <h1 className="form-title">
          {isArabic ? "Hotel Booking — DXB (Arabic)" : "Hotel Booking — DXB"}
        </h1>
        <div className="form-title-line" />
      </div>

      <div className="fields-stack">
        <FormField id="hb-name" label={isArabic ? "Name / الاسم" : "Name"}>
          <input
            id="hb-name"
            type="text"
            name="name"
            required
            placeholder={isArabic ? "Enter your name / أدخل اسمك" : "Enter your name"}
            className="field-input"
          />
        </FormField>
        <FormField id="hb-contact" label={isArabic ? "Phone Number / رقم الهاتف" : "Phone Number"}>
          <div className="phone-row">
            <CountrySelect name="country" />
            <input
              id="hb-contact"
              type="tel"
              name="contact"
              required
              placeholder={isArabic ? "Phone number / رقم الهاتف" : "Phone number"}
              className="field-input phone-input"
            />
          </div>
        </FormField>
      </div>
      <SubmitButton loading={loading} />
      <StatusMessage success={success} error={error} />
    </form>
  );
}

function EmiratesCustomerCareForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]   = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true); setSuccess(false); setError(false);
    const f = e.target;
    const payload = {
      form: "Emirates- Customer Care",
      name: f.name.value,
      country: f.country.value,
      contact: f.contact.value,
    };
    try {
      const res = await fetch("/api/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (res.ok && result.success) { setSuccess(true); f.reset(); }
      else setError(true);
    } catch { setError(true); }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="form-body">
      <div className="form-title-wrap">
        <h1 className="form-title">Emirates- Customer Care</h1>
        <div className="form-title-line" />
      </div>
      <div className="fields-stack">
        <FormField id="ecc-name" label="Name">
          <input id="ecc-name" type="text" name="name" required placeholder="Enter your name" className="field-input" />
        </FormField>
        <FormField id="ecc-contact" label="Phone Number">
          <div className="phone-row">
            <CountrySelect name="country" />
            <input id="ecc-contact" type="tel" name="contact" required placeholder="Phone number" className="field-input phone-input" />
          </div>
        </FormField>
      </div>
      <SubmitButton loading={loading} />
      <StatusMessage success={success} error={error} />
    </form>
  );
}

/* ─── Page Shell ───────────────────────────────────────────── */

export default function Home() {
  const [mounted, setMounted]     = useState(false);
  const [activeForm, setActiveForm] = useState("real-estate");

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    return (
      <div className="page-shell">
        <div className="skeleton-pulse">
          <div className="sk-bar sk-bar--short" />
          <div className="sk-bar sk-bar--long" />
          <div className="sk-bar sk-bar--long" />
          <div className="sk-bar sk-bar--btn" />
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      {/* ── Logo ── */}
      <header className="page-header">
        <a href="https://devmatesolutions.com" target="_blank" rel="noopener noreferrer" className="logo-link">
          <div className="logo-title">
            <span className="logo-dev">DEV</span><span className="logo-mate">MATE</span><span className="logo-solutions"> SOLUTIONS</span>
          </div>
          <div className="logo-subtitle">DXB | NY | MUSCAT</div>
        </a>
      </header>

      {/* ── Form Card ── */}
      <main className="card">
        {/* Form Switcher */}
        <nav className="form-nav" aria-label="Select form">
          {FORMS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`nav-tab${activeForm === f.id ? " nav-tab--active" : ""}`}
              onClick={() => setActiveForm(f.id)}
            >
              {f.label}
            </button>
          ))}
        </nav>

        {/* Active Form */}
        <div className="form-area">
          {activeForm === "real-estate" && <RealEstateForm />}
          {activeForm === "hotel-booking" && <HotelBookingForm />}
          {activeForm === "emirates-customer-care" && <EmiratesCustomerCareForm />}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="page-footer">
        <a href="mailto:management@devmatesolutions.com" className="footer-link">
          management@devmatesolutions.com
        </a>
        <span className="footer-sep">·</span>
        <a href="https://devmatesolutions.com" target="_blank" rel="noopener noreferrer" className="footer-link">
          devmatesolutions.com
        </a>
      </footer>
    </div>
  );
}
