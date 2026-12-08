"use client";

const testimonials = [
  {
    quote: "Alice overdelivered on this project. She brought her own expertise to the table, which elevated the final result beyond what I initially had in mind. I feel equipped with both a strong asset and a system I can use long-term. Great experience overall — I'll definitely be working with her again.",
    name: "Ande Small",
    title: "Client",
    initial: "A",
  },
  {
    quote: "Alice communicated clearly, followed through on every update, and brought a creative eye that really elevated the look and flow of my course platform. I appreciate her patience, professionalism, and dedication to getting everything just right. Highly recommended.",
    name: "Portia Henderson",
    title: "Client",
    initial: "P",
  },
];

export default function Testimonials() {
  return (
    <section className="section" style={{ background: "var(--forest)" }}>
      <div className="wrap">
        <p className="label" style={{ color: "var(--coral)", marginBottom: 12 }}>What people say</p>
        <div className="accent-line" style={{ background: "var(--cv)" }} />
        <h2 className="f-serif reveal" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 500, marginBottom: 48, color: "var(--bg)" }}>
          In their words
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {testimonials.map((t, i) => (
            <div key={i} className="reveal" style={{
              background: "rgba(255,247,232,0.05)",
              border: "1px solid rgba(255,247,232,0.1)",
              borderRadius: 16,
              padding: 36,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}>
              {/* Quote mark */}
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, lineHeight: 1, color: "var(--cv)", opacity: 0.6 }}>&ldquo;</span>

              <p style={{ fontSize: 16, lineHeight: 1.85, color: "rgba(255,247,232,0.8)", flex: 1, marginTop: -16 }}>
                {t.quote}
              </p>

              {/* Attribution */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 8, borderTop: "1px solid rgba(255,247,232,0.1)" }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: "var(--cv)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "var(--forest)" }}>{t.initial}</span>
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "var(--bg)" }}>{t.name}</p>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,187,166,0.65)", marginTop: 2 }}>{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .testi-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
