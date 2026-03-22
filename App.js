import React, { useMemo, useState } from "react";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzilMOsARvQtZVnoepaUNqlKoDbliejBBHIp_Og0lYquXbW6bHcrYnLuGBEcqrjG4A/exec";

const WHATSAPP_LINK = "https://wa.me/16128768152";
const SUPPORT_EMAIL = "moneyland@gmail.com";
const SUPPORT_PHONE = "612-876-8152";
const BUSINESS_ADDRESS = "14323 Anston Ave, Rosemount, MN 55068";
const REGION = "United States";

const COUNTRIES = [
  "Kenya",
  "Uganda",
  "Tanzania",
  "Rwanda",
  "Ghana",
  "Nigeria",
  "South Africa",
  "India",
  "Pakistan",
  "Bangladesh",
  "Philippines",
  "Mexico",
  "Morocco",
  "Egypt",
  "Senegal",
  "Cameroon",
  "Côte d'Ivoire",
  "Liberia",
  "Zambia",
  "Zimbabwe",
  "Thailand",
  "Vietnam",
  "Indonesia",
  "Jamaica",
];

const FAQS = [
  {
    q: "How do I start a transfer?",
    a: "Fill out the transfer request form on the website, submit your details, and Moneyland will generate a tracking code for your request.",
  },
  {
    q: "Can I track my transfer?",
    a: "Yes. Use the tracking code provided after submission to check the status of your transfer request.",
  },
  {
    q: "Does Moneyland support global transfers?",
    a: "Moneyland is being built for global money transfers, with support expanding over time by country and service availability.",
  },
  {
    q: "How do I contact support?",
    a: "You can contact Moneyland by phone, email, or WhatsApp using the contact details shown throughout the site.",
  },
  {
    q: "Is Moneyland Wallet available now?",
    a: "Wallet-style features are planned and may roll out in phases. Availability depends on launch stage, region, and service readiness.",
  },
  {
    q: "What happens if I enter the wrong recipient information?",
    a: "Contact support as quickly as possible. Moneyland will review the request and guide you on the next steps.",
  },
];

export default function App() {
  const [form, setForm] = useState({
    senderName: "",
    senderPhone: "",
    senderEmail: "",
    amountUsd: "",
    recipientName: "",
    recipientCountry: "",
    mpesaNumber: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(null);
  const [trackingCode, setTrackingCode] = useState("");
  const [trackingResult, setTrackingResult] = useState(null);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [loadingTrack, setLoadingTrack] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const estimatedAmount = useMemo(() => {
    const usd = Number(form.amountUsd || 0);
    return usd.toFixed(2);
  }, [form.amountUsd]);

  function updateForm(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function createTrackingCode() {
    return "ML" + Math.floor(100000 + Math.random() * 900000);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoadingSubmit(true);
    setSubmitMessage("");

    const transfer = {
      ...form,
      trackingCode: createTrackingCode(),
      status: "Pending review",
      createdAt: new Date().toLocaleString(),
    };

    try {
      if (GOOGLE_SCRIPT_URL) {
        const res = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          body: JSON.stringify(transfer),
        });

        const data = await res.json().catch(() => null);

        if (data && data.success === false) {
          throw new Error(data.message || "Submission failed");
        }
      }

      setSubmitted(transfer);
      setTrackingCode(transfer.trackingCode);
      setTrackingResult(null);
      setSubmitMessage("Transfer request submitted successfully.");

      setForm({
        senderName: "",
        senderPhone: "",
        senderEmail: "",
        amountUsd: "",
        recipientName: "",
        recipientCountry: "",
        mpesaNumber: "",
        notes: "",
      });
    } catch (error) {
      setSubmitMessage("There was a problem submitting the transfer request.");
    } finally {
      setLoadingSubmit(false);
    }
  }

  async function handleTrack(e) {
    e.preventDefault();
    setLoadingTrack(true);

    try {
      if (!GOOGLE_SCRIPT_URL) {
        if (submitted && submitted.trackingCode === trackingCode) {
          setTrackingResult(submitted);
        } else {
          setTrackingResult({ notFound: true });
        }
        return;
      }

      const res = await fetch(
        `${GOOGLE_SCRIPT_URL}?trackingCode=${encodeURIComponent(trackingCode)}`
      );
      const data = await res.json();

      if (data.found) {
        setTrackingResult(data.transfer);
      } else {
        setTrackingResult({ notFound: true });
      }
    } catch (error) {
      setTrackingResult({ notFound: true });
    } finally {
      setLoadingTrack(false);
    }
  }

  return (
    <div className="moneyland-app">
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f8fafc;
          color: #0f172a;
        }
        a { text-decoration: none; color: inherit; }
        .container {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .navbar-wrap {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #e2e8f0;
        }
        .navbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          min-height: 78px;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .logo-box {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb, #38bdf8);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 20px;
          box-shadow: 0 10px 24px rgba(37, 99, 235, 0.25);
        }
        .brand-title {
          font-size: 21px;
          font-weight: 800;
          line-height: 1.1;
        }
        .brand-subtitle {
          font-size: 12px;
          font-weight: 700;
          color: #1d4ed8;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-top: 3px;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 22px;
          flex-wrap: wrap;
        }
        .nav-links a {
          color: #334155;
          font-size: 14px;
          font-weight: 600;
        }
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 20px;
          border-radius: 999px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: 0.2s ease;
        }
        .btn-primary {
          background: #1d4ed8;
          color: white;
        }
        .btn-primary:hover { background: #1e40af; }
        .btn-dark {
          background: #0f172a;
          color: white;
        }
        .btn-dark:hover { background: #111827; }
        .btn-light {
          background: white;
          color: #1d4ed8;
          border: 1px solid #cbd5e1;
        }
        .hero {
          background: linear-gradient(180deg, #eff6ff 0%, #ffffff 100%);
          padding: 74px 0 54px;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 28px;
          align-items: center;
        }
        .hero-badge {
          display: inline-block;
          background: #dbeafe;
          color: #1d4ed8;
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 18px;
        }
        .hero-title {
          margin: 0;
          font-size: 56px;
          line-height: 1.04;
          font-weight: 800;
          letter-spacing: -1px;
        }
        .hero-text {
          margin-top: 18px;
          font-size: 18px;
          line-height: 1.75;
          color: #475569;
          max-width: 670px;
        }
        .hero-buttons {
          display: flex;
          gap: 14px;
          margin-top: 28px;
          flex-wrap: wrap;
        }
        .card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 24px;
          padding: 24px;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
        }
        .stat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin-top: 28px;
        }
        .stat-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 16px;
        }
        .section {
          padding: 74px 0;
        }
        .section-light {
          background: #f8fafc;
        }
        .section-soft {
          background: #eff6ff;
        }
        .section-dark {
          background: #0f172a;
          color: white;
        }
        .section-title {
          margin: 0;
          font-size: 38px;
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        .section-text {
          margin-top: 14px;
          color: #475569;
          font-size: 17px;
          line-height: 1.75;
          max-width: 760px;
        }
        .grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 28px;
        }
        .grid-2 {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 24px;
          align-items: start;
        }
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          margin-top: 24px;
        }
        .field, .textarea, .select {
          width: 100%;
          padding: 14px 15px;
          border-radius: 14px;
          border: 1px solid #cbd5e1;
          font-size: 15px;
          background: white;
        }
        .textarea {
          min-height: 110px;
          resize: vertical;
        }
        .muted {
          color: #64748b;
        }
        .mini-title {
          color: #1d4ed8;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .estimate-box {
          margin-top: 18px;
          padding: 18px;
          border-radius: 18px;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
        }
        .info-block {
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          color: white;
          border-radius: 24px;
          padding: 24px;
        }
        .country-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-top: 28px;
        }
        .country-chip {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 16px;
          font-weight: 600;
          color: #334155;
          text-align: center;
        }
        .faq-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
          margin-top: 28px;
        }
        .footer {
          background: white;
          border-top: 1px solid #e2e8f0;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.15fr 1fr 1fr 1fr 1fr;
          gap: 24px;
          padding: 42px 0 28px;
        }
        .footer-title {
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 12px;
          font-size: 15px;
        }
        .footer-links {
          display: grid;
          gap: 10px;
        }
        .footer-links a, .footer-links div, .footer-links p {
          color: #475569;
          font-size: 14px;
          line-height: 1.7;
        }
        .footer-bottom {
          border-top: 1px solid #e2e8f0;
          padding: 18px 0 30px;
          color: #64748b;
          font-size: 13px;
          line-height: 1.8;
        }
        .wallet-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 28px;
        }
        .wallet-note {
          margin-top: 24px;
          padding: 18px;
          border-radius: 18px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }
        @media (max-width: 1024px) {
          .hero-grid,
          .grid-2,
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .grid-3,
          .faq-grid,
          .country-grid,
          .wallet-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .stat-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 720px) {
          .navbar {
            flex-direction: column;
            align-items: flex-start;
            padding: 16px 0;
          }
          .nav-links {
            width: 100%;
            gap: 12px;
          }
          .hero-title {
            font-size: 40px;
          }
          .grid-3,
          .faq-grid,
          .country-grid,
          .wallet-grid,
          .form-grid,
          .stat-grid {
            grid-template-columns: 1fr;
          }
          .section-title {
            font-size: 30px;
          }
        }
      `}</style>

      <div className="navbar-wrap">
        <div className="container navbar">
          <div className="brand">
            <div className="logo-box">M</div>
            <div>
              <div className="brand-title">Moneyland</div>
              <div className="brand-subtitle">Global Money Transfers</div>
            </div>
          </div>

          <div className="nav-links">
            <a href="#how">How it works</a>
            <a href="#countries">Countries</a>
            <a href="#transfer">Transfer</a>
            <a href="#track">Track</a>
            <a href="#security">Security</a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">Fast. Simple. Built for global transfers.</div>
            <h1 className="hero-title">Send money globally with confidence.</h1>
            <p className="hero-text">
              Moneyland helps families and individuals send money worldwide in a
              cleaner, easier, and more trusted way. Start a transfer, view a simple
              estimate, and track your request all in one place.
            </p>

            <div className="hero-buttons">
              <a href="#transfer" className="btn btn-primary">Start transfer</a>
              <a href="#track" className="btn btn-dark">Track transfer</a>
              <a href="#wallet" className="btn btn-light">Explore wallet</a>
            </div>

            <div className="stat-grid">
              <div className="stat-card">
                <div style={{ fontWeight: 800, fontSize: 18 }}>Quick</div>
                <div className="muted" style={{ marginTop: 6 }}>Simple request process</div>
              </div>
              <div className="stat-card">
                <div style={{ fontWeight: 800, fontSize: 18 }}>Trusted</div>
                <div className="muted" style={{ marginTop: 6 }}>Clear support and tracking</div>
              </div>
              <div className="stat-card">
                <div style={{ fontWeight: 800, fontSize: 18 }}>Global</div>
                <div className="muted" style={{ marginTop: 6 }}>Built for international transfers</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="mini-title">Global transfer estimate</div>
            <div style={{ fontSize: 34, fontWeight: 800, marginTop: 8 }}>
              Start with your USD amount
            </div>
            <div className="muted" style={{ marginTop: 12, lineHeight: 1.7 }}>
              Enter an amount below to get a quick starting estimate before you submit
              your transfer request.
            </div>

            <div style={{ marginTop: 24 }}>
              <label style={{ fontSize: 14, fontWeight: 700 }}>Amount in USD</label>
              <input
                className="field"
                style={{ marginTop: 8 }}
                type="number"
                value={form.amountUsd}
                onChange={(e) => updateForm("amountUsd", e.target.value)}
                placeholder="100"
              />
            </div>

            <div className="estimate-box">
              <div style={{ fontSize: 14, color: "#1d4ed8", fontWeight: 700 }}>
                Starting amount
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>
                ${estimatedAmount} USD
              </div>
            </div>

            <div style={{ marginTop: 22, display: "grid", gap: 12 }}>
              <a href={`tel:${SUPPORT_PHONE.replace(/[^0-9]/g, "")}`} style={{ fontWeight: 700 }}>
                Call: {SUPPORT_PHONE}
              </a>
              <a href={`mailto:${SUPPORT_EMAIL}`} style={{ fontWeight: 700 }}>
                Email: {SUPPORT_EMAIL}
              </a>
              <div className="muted">{BUSINESS_ADDRESS}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="section">
        <div className="container">
          <h2 className="section-title">How Moneyland works</h2>
          <p className="section-text">
            The process is simple. Submit your details, receive a tracking code,
            and follow your request from one place.
          </p>

          <div className="grid-3">
            <div className="card">
              <div className="mini-title">01</div>
              <h3>Enter transfer details</h3>
              <p className="section-text" style={{ maxWidth: "100%", fontSize: 16, marginTop: 10 }}>
                Fill out the transfer request with sender details, amount, recipient name, and destination information.
              </p>
            </div>
            <div className="card">
              <div className="mini-title">02</div>
              <h3>Receive a tracking code</h3>
              <p className="section-text" style={{ maxWidth: "100%", fontSize: 16, marginTop: 10 }}>
                Once your request is submitted, Moneyland generates a code you can use to track the request status.
              </p>
            </div>
            <div className="card">
              <div className="mini-title">03</div>
              <h3>Track your request</h3>
              <p className="section-text" style={{ maxWidth: "100%", fontSize: 16, marginTop: 10 }}>
                Use your tracking code any time to check whether your request is pending, processing, or completed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="countries" className="section section-light">
        <div className="container">
          <div className="mini-title">Where you can send money</div>
          <h2 className="section-title" style={{ marginTop: 10 }}>Popular countries</h2>
          <p className="section-text">
            Moneyland is being built for global transfers, with country support expanding over time.
            Below is a preview list of markets we aim to serve as the platform grows.
          </p>

          <div className="country-grid">
            {COUNTRIES.map((country) => (
              <div key={country} className="country-chip">{country}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="wallet" className="section section-soft">
        <div className="container grid-2">
          <div>
            <div className="hero-badge">Introducing Moneyland Wallet</div>
            <h2 className="section-title">
              Send smarter from the United States with an all-in-one wallet experience
            </h2>
            <p className="section-text">
              Moneyland is building a wallet-style experience to make sending money
              feel simpler, faster, and easier to follow. The goal is to help users
              fund transfers, track activity, and manage cross-border sending in one place.
            </p>

            <div className="wallet-grid">
              <div className="card">
                <div style={{ fontWeight: 800, fontSize: 18, color: "#1d4ed8" }}>Better value</div>
                <p className="section-text" style={{ maxWidth: "100%", fontSize: 15, marginTop: 10 }}>
                  Get more clarity on pricing, rates, and offers as Moneyland expands its service.
                </p>
              </div>
              <div className="card">
                <div style={{ fontWeight: 800, fontSize: 18, color: "#1d4ed8" }}>Fast refunds</div>
                <p className="section-text" style={{ maxWidth: "100%", fontSize: 15, marginTop: 10 }}>
                  If a transfer request needs to be changed or canceled, support will work to resolve it quickly.
                </p>
              </div>
              <div className="card">
                <div style={{ fontWeight: 800, fontSize: 18, color: "#1d4ed8" }}>Support</div>
                <p className="section-text" style={{ maxWidth: "100%", fontSize: 15, marginTop: 10 }}>
                  Responsive help, direct communication, and clearer updates throughout the process.
                </p>
              </div>
              <div className="card">
                <div style={{ fontWeight: 800, fontSize: 18, color: "#1d4ed8" }}>Smarter sending</div>
                <p className="section-text" style={{ maxWidth: "100%", fontSize: 15, marginTop: 10 }}>
                  A wallet system can make funding transfers and managing recipients easier over time.
                </p>
              </div>
              <div className="card">
                <div style={{ fontWeight: 800, fontSize: 18, color: "#1d4ed8" }}>More security</div>
                <p className="section-text" style={{ maxWidth: "100%", fontSize: 15, marginTop: 10 }}>
                  Moneyland is being built with a strong focus on security, visibility, and peace of mind.
                </p>
              </div>
              <div className="card">
                <div style={{ fontWeight: 800, fontSize: 18, color: "#1d4ed8" }}>Clear balance view</div>
                <p className="section-text" style={{ maxWidth: "100%", fontSize: 15, marginTop: 10 }}>
                  Future wallet tools may allow senders to see available funds and transfer activity in one place.
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0, fontSize: 28 }}>Wallet availability</h3>
            <p className="section-text" style={{ maxWidth: "100%", marginTop: 14 }}>
              Moneyland Wallet is planned first for senders in the United States.
            </p>
            <p className="section-text" style={{ maxWidth: "100%", marginTop: 14 }}>
              Not based in the United States? You may still be able to use Moneyland’s transfer request service
              as supported regions expand over time.
            </p>
            <p className="section-text" style={{ maxWidth: "100%", marginTop: 14 }}>
              Recipient wallet tools may also be introduced in the future to give recipients more flexibility and control.
            </p>

            <div className="wallet-note">
              <div style={{ fontWeight: 800, color: "#0f172a" }}>Important notes</div>
              <p className="muted" style={{ fontSize: 14, marginTop: 10 }}>
                Better rates, wallet tools, refunds, and expanded country support may vary by launch phase,
                country, payment method, and service availability.
              </p>
              <p className="muted" style={{ fontSize: 14, marginTop: 10 }}>
                Any digital wallet, stored-value, or stable-value features should only be described as available
                once they are actually live and legally ready for customer use.
              </p>
              <p className="muted" style={{ fontSize: 14, marginTop: 10 }}>
                Moneyland should not claim stablecoin, USDC, or cash-out features unless those features are truly implemented.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="transfer" className="section section-light">
        <div className="container grid-2">
          <div className="card">
            <div className="mini-title">Transfer request</div>
            <h2 className="section-title" style={{ fontSize: 32, marginTop: 10 }}>Start your transfer</h2>
            <p className="section-text" style={{ marginTop: 10 }}>
              Fill out the form below. Your request can be saved to your Google Sheet and tracked by code.
            </p>

            <form onSubmit={handleSubmit} className="form-grid">
              <input
                className="field"
                placeholder="Your full name"
                value={form.senderName}
                onChange={(e) => updateForm("senderName", e.target.value)}
                required
              />
              <input
                className="field"
                placeholder="Your phone number"
                value={form.senderPhone}
                onChange={(e) => updateForm("senderPhone", e.target.value)}
                required
              />
              <input
                className="field"
                placeholder="Your email"
                value={form.senderEmail}
                onChange={(e) => updateForm("senderEmail", e.target.value)}
                required
              />
              <input
                className="field"
                placeholder="Amount in USD"
                value={form.amountUsd}
                onChange={(e) => updateForm("amountUsd", e.target.value)}
                required
              />
              <input
                className="field"
                placeholder="Recipient full name"
                value={form.recipientName}
                onChange={(e) => updateForm("recipientName", e.target.value)}
                required
              />
              <select
                className="select"
                value={form.recipientCountry}
                onChange={(e) => updateForm("recipientCountry", e.target.value)}
                required
              >
                <option value="">Choose destination country</option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
              <input
                className="field"
                placeholder="Recipient phone or wallet number"
                value={form.mpesaNumber}
                onChange={(e) => updateForm("mpesaNumber", e.target.value)}
                required
                style={{ gridColumn: "1 / -1" }}
              />
              <textarea
                className="textarea"
                placeholder="Notes"
                value={form.notes}
                onChange={(e) => updateForm("notes", e.target.value)}
                style={{ gridColumn: "1 / -1" }}
              />
              <div style={{ gridColumn: "1 / -1" }}>
                <button type="submit" className="btn btn-primary" disabled={loadingSubmit}>
                  {loadingSubmit ? "Submitting..." : "Submit transfer request"}
                </button>
              </div>
            </form>

            {submitMessage ? (
              <div style={{ marginTop: 16, color: "#475569", fontWeight: 600 }}>
                {submitMessage}
              </div>
            ) : null}

            {submitted && (
              <div className="estimate-box" style={{ marginTop: 22 }}>
                <div style={{ fontWeight: 800, color: "#1d4ed8" }}>Request submitted</div>
                <div style={{ marginTop: 8 }}>
                  Tracking code: <strong>{submitted.trackingCode}</strong>
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="info-block">
              <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.05em" }}>NEED HELP?</div>
              <h3 style={{ fontSize: 30, marginTop: 10, marginBottom: 0 }}>
                Talk to Moneyland on WhatsApp
              </h3>
              <p style={{ lineHeight: 1.75, color: "#e0f2fe", marginTop: 14 }}>
                Reach out directly if you have questions about a request, transfer details,
                destination country support, or anything else before submitting.
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="btn"
                style={{ background: "#ffffff", color: "#1d4ed8", marginTop: 18 }}
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="card" style={{ marginTop: 20 }}>
              <h3 style={{ marginTop: 0 }}>Contact</h3>
              <p className="section-text" style={{ maxWidth: "100%", marginTop: 10 }}>
                Phone: {SUPPORT_PHONE}
                <br />
                Email: {SUPPORT_EMAIL}
                <br />
                Address: {BUSINESS_ADDRESS}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="track" className="section">
        <div className="container">
          <h2 className="section-title">Track your transfer</h2>
          <p className="section-text">
            Enter your Moneyland tracking code below to check the current status.
          </p>

          <div className="card" style={{ marginTop: 24 }}>
            <form
              onSubmit={handleTrack}
              style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
            >
              <input
                className="field"
                style={{ flex: 1, minWidth: 280 }}
                placeholder="Enter tracking code"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
              />
              <button type="submit" className="btn btn-dark" disabled={loadingTrack}>
                {loadingTrack ? "Checking..." : "Track"}
              </button>
            </form>

            {trackingResult && (
              <div style={{ marginTop: 22 }}>
                {trackingResult.notFound ? (
                  <div
                    style={{
                      padding: 16,
                      background: "#fff7ed",
                      border: "1px solid #fed7aa",
                      borderRadius: 16,
                    }}
                  >
                    Tracking code not found.
                  </div>
                ) : (
                  <div
                    style={{
                      padding: 18,
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: 16,
                      lineHeight: 1.85,
                    }}
                  >
                    <div><strong>Status:</strong> {trackingResult.status}</div>
                    <div><strong>Tracking Code:</strong> {trackingResult.trackingCode}</div>
                    <div><strong>Amount:</strong> ${trackingResult.amountUsd}</div>
                    <div><strong>Recipient:</strong> {trackingResult.recipientName}</div>
                    <div><strong>Destination Country:</strong> {trackingResult.recipientCountry || "Not specified"}</div>
                    <div><strong>Contact Number:</strong> {trackingResult.mpesaNumber}</div>
                    <div><strong>Created At:</strong> {trackingResult.createdAt}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="story" className="section section-soft">
        <div className="container grid-2">
          <div className="card">
            <div className="mini-title">Our story</div>
            <h2 className="section-title" style={{ fontSize: 32, marginTop: 10 }}>
              Built to make sending money feel easier
            </h2>
            <p className="section-text" style={{ maxWidth: "100%", marginTop: 12 }}>
              Moneyland is being built with a simple mission: help people support
              friends and family abroad in a way that feels straightforward, personal,
              and dependable.
            </p>
            <p className="section-text" style={{ maxWidth: "100%", marginTop: 12 }}>
              We want the process to be clear from start to finish. Better communication,
              cleaner tracking, and direct support all matter when people are sending
              money that loved ones are counting on.
            </p>
          </div>

          <div id="security" className="card">
            <div className="mini-title">Security</div>
            <h2 className="section-title" style={{ fontSize: 32, marginTop: 10 }}>
              A safer and clearer experience
            </h2>
            <p className="section-text" style={{ maxWidth: "100%", marginTop: 12 }}>
              Moneyland is being designed around visibility, accountability, and cleaner
              communication. Transfer requests can be tracked, organized, and reviewed
              more clearly than informal processes.
            </p>
            <p className="section-text" style={{ maxWidth: "100%", marginTop: 12 }}>
              As the platform grows, security and service controls can evolve with it.
              That includes better workflows, clearer statuses, and more structured support.
            </p>
          </div>
        </div>
      </section>

      <section id="faqs" className="section">
        <div className="container">
          <div className="mini-title">Support</div>
          <h2 className="section-title" style={{ marginTop: 10 }}>FAQs</h2>
          <p className="section-text">
            Common questions about transfers, tracking, support, and future wallet features.
          </p>

          <div className="faq-grid">
            {FAQS.map((item) => (
              <div className="card" key={item.q}>
                <div style={{ fontWeight: 800, fontSize: 18 }}>{item.q}</div>
                <p className="section-text" style={{ maxWidth: "100%", fontSize: 15, marginTop: 10 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark section">
        <div className="container">
          <h2 className="section-title" style={{ color: "white" }}>Send with confidence</h2>
          <p className="section-text" style={{ color: "#cbd5e1" }}>
            Moneyland is built to feel clear, simple, and trustworthy from the first click.
          </p>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand">
              <div className="logo-box">M</div>
              <div>
                <div className="brand-title">Moneyland</div>
                <div className="brand-subtitle">Global Money Transfers</div>
              </div>
            </div>
            <p className="muted" style={{ marginTop: 16, lineHeight: 1.8 }}>
              Fast global money transfers with a simple process, personal support, and clear tracking.
            </p>
            <p className="muted" style={{ marginTop: 12, lineHeight: 1.8 }}>
              {BUSINESS_ADDRESS}
            </p>
            <p className="muted" style={{ marginTop: 12, lineHeight: 1.8 }}>
              Phone: {SUPPORT_PHONE}
              <br />
              Email: {SUPPORT_EMAIL}
            </p>
          </div>

          <div>
            <div className="footer-title">Homepage</div>
            <div className="footer-links">
              <a href="#how">How it works</a>
              <a href="#countries">Countries</a>
              <a href="#transfer">Transfer</a>
              <a href="#track">Track transfer</a>
            </div>

            <div className="footer-title" style={{ marginTop: 22 }}>Legal</div>
            <div className="footer-links">
              <a href="/">Customer Complaints</a>
              <a href="/">Terms & Conditions</a>
              <a href="/">Privacy Policy</a>
            </div>
          </div>

          <div>
            <div className="footer-title">Company</div>
            <div className="footer-links">
              <a href="#story">Our Story</a>
              <a href="#security">Security</a>
              <a href="#countries">Countries</a>
              <a href="/">Careers</a>
            </div>
          </div>

          <div>
            <div className="footer-title">Support</div>
            <div className="footer-links">
              <a href="#faqs">FAQs</a>
              <a href="#wallet">Moneyland Wallet FAQs</a>
              <a href={`mailto:${SUPPORT_EMAIL}`}>Contact Us</a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>

          <div>
            <div className="footer-title">Choose your Region</div>
            <div
              style={{
                border: "1px solid #cbd5e1",
                borderRadius: 12,
                padding: "12px 14px",
                background: "#f8fafc",
                color: "#0f172a",
                fontWeight: 600,
                marginBottom: 14,
              }}
            >
              {REGION}
            </div>

            <div className="footer-title">Countries</div>
            <div
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: 16,
                padding: 14,
                background: "#f8fafc",
                maxHeight: 220,
                overflowY: "auto",
              }}
            >
              <div className="footer-links" style={{ gap: 8 }}>
                {COUNTRIES.map((country) => (
                  <div key={country}>{country}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          © 2026 Moneyland. All rights reserved.
          <br />
          Moneyland is being organized in Minnesota. Company registration is pending.
          <br />
          Business address: {BUSINESS_ADDRESS}
          <br />
          Do not list money transmitter licenses, NMLS numbers, state approvals, or regulatory disclosures on this website until they are officially issued to Moneyland.
        </div>
      </footer>
    </div>
  );
}