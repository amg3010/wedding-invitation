import { useState } from "react";
import "./App.css";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzo129xHB9QpJoYOWK5U76OwFR4ptZjXxGATW-P8Y85tbkcdo3wgxN7jYFE26arR6E/exec";

export default function App() {
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [data, setData] = useState({
    name: "",
    attending: "",
    menu: "",
    allergies: "",
    message: "",
  });

  const update = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const submitRSVP = async () => {
    try {
      setSending(true);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(data),
      });

      setStep(6);
    } catch (e) {
      alert("Error sending RSVP. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Carina & Gabriel</h1>
        <p>June 22, 2026</p>

<a
  href="https://www.google.com/maps/place/Chalette+Events/@47.0854137,27.6528797,875m/data=!3m2!1e3!4b1!4m6!3m5!1s0x40caf9cf31a0adf7:0xdf3238f5dcce7d34!8m2!3d47.0854101!4d27.6554546!16s%2Fg%2F11h2prph9h?entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D"
  target="_blank"
  rel="noreferrer"
  style={{
    display: "inline-block",
    marginBottom: 16,
    color: "#2f6b3c",
    textDecoration: "none",
    fontWeight: 500,
  }}
>
  📍 Chalette Events, Iași — Open in Google Maps
</a>


        {step === 0 && (
          <button onClick={() => setStep(1)}>RSVP</button>
        )}

        {step === 1 && (
          <>
            <input
              placeholder="Your name"
              value={data.name}
              onChange={(e) => update("name", e.target.value)}
            />
            <button disabled={!data.name} onClick={() => setStep(2)}>
              Next
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <button
              onClick={() => {
                update("attending", "yes");
                setStep(3);
              }}
            >
              ✅ Yes, I’m coming
            </button>
            <button
              onClick={() => {
                update("attending", "no");
                setStep(3);
              }}
            >
              ❌ I can’t make it
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <select
              value={data.menu}
              onChange={(e) => update("menu", e.target.value)}
            >
              <option value="">Select menu</option>
              <option value="meat">Meat</option>
              <option value="fish">Fish</option>
              <option value="vegetarian">Vegetarian</option>
            </select>
            <button disabled={!data.menu} onClick={() => setStep(4)}>
              Next
            </button>
          </>
        )}

        {step === 4 && (
          <>
            <input
              placeholder="Allergies (optional)"
              value={data.allergies}
              onChange={(e) => update("allergies", e.target.value)}
            />
            <button onClick={() => setStep(5)}>Next</button>
          </>
        )}

        {step === 5 && (
          <>
            <textarea
              placeholder="Message for us"
              value={data.message}
              onChange={(e) => update("message", e.target.value)}
            />
            <button onClick={submitRSVP} disabled={sending}>
              {sending ? "Sending..." : "Submit RSVP"}
            </button>
          </>
        )}

        {step === 6 && (
          <>
            <h2>Thank you 💚</h2>
            <p>Your response has been saved.</p>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#6b7f4a",
    fontFamily: "system-ui, sans-serif",
    padding: 20,
  },
  card: {
    background: "white",
    padding: 32,
    borderRadius: 20,
    width: "100%",
    maxWidth: 380,          // ✅ responsive instead of fixed
    textAlign: "center",
    boxSizing: "border-box",
  },
  title: {
    marginBottom: 12,
    lineHeight: 1.2,        // ✅ prevents overlap
    fontSize: "1.8rem",
  },
};

``