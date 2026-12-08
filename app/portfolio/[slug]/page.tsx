import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import { projects, getProject, PMCaseStudy } from "@/lib/projects";
import { ArrowUpRight } from "lucide-react";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.name} — Alice Arimoro`, description: p.tagline };
}

/* ─── small style tokens ──────────────────────────────────────────── */
const LABEL: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 10,
  letterSpacing: "0.14em",
  textTransform: "uppercase" as const,
  color: "var(--coral)",
  marginBottom: 16,
};

const SECTION_TITLE: React.CSSProperties = {
  fontFamily: "'Playfair Display', serif",
  fontSize: "clamp(1.3rem,2.5vw,1.75rem)",
  fontWeight: 500,
  color: "var(--forest)",
  marginBottom: 20,
};

const PROSE: React.CSSProperties = {
  fontSize: 15,
  lineHeight: 1.85,
  color: "var(--fm)",
};

const CARD: React.CSSProperties = {
  background: "var(--white)",
  border: "1px solid var(--border)",
  borderRadius: 14,
  padding: "28px 32px",
  marginBottom: 0,
};

const DARK_CARD: React.CSSProperties = {
  background: "var(--forest)",
  borderRadius: 14,
  padding: "28px 32px",
  marginBottom: 0,
};

const TABLE_TH: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 10,
  letterSpacing: "0.12em",
  textTransform: "uppercase" as const,
  color: "var(--coral)",
  padding: "10px 16px",
  textAlign: "left" as const,
  borderBottom: "1px solid rgba(22,33,23,0.1)",
  whiteSpace: "nowrap" as const,
};

const TABLE_TD: React.CSSProperties = {
  fontSize: 13,
  lineHeight: 1.65,
  color: "var(--fm)",
  padding: "12px 16px",
  borderBottom: "1px solid rgba(22,33,23,0.06)",
  verticalAlign: "top" as const,
};

/* ─── reusable sub-components ─────────────────────────────────────── */

function SectionHeader({ label, title }: { label: string; title?: string }) {
  return (
    <div style={{ marginBottom: title ? 28 : 20 }}>
      <p style={LABEL}>{label}</p>
      {title && <h2 style={SECTION_TITLE}>{title}</h2>}
    </div>
  );
}

function PMSection({ children, border = true }: { children: React.ReactNode; border?: boolean }) {
  return (
    <div style={{ paddingBottom: 52, marginBottom: 52, borderBottom: border ? "1px solid var(--border)" : "none" }}>
      {children}
    </div>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, { bg: string; color: string }> = {
    "Must have": { bg: "rgba(22,33,23,0.9)", color: "#ffbba6" },
    "Should have": { bg: "rgba(255,140,107,0.15)", color: "#c05a30" },
    "Could have": { bg: "rgba(22,33,23,0.06)", color: "var(--forest)" },
    "Won't have (MVP)": { bg: "rgba(22,33,23,0.04)", color: "rgba(22,33,23,0.4)" },
    "Later": { bg: "rgba(22,33,23,0.06)", color: "var(--forest)" },
  };
  const style = colors[priority] ?? { bg: "rgba(22,33,23,0.06)", color: "var(--forest)" };
  return (
    <span style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: 100,
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 9,
      letterSpacing: "0.08em",
      whiteSpace: "nowrap" as const,
      background: style.bg,
      color: style.color,
    }}>
      {priority}
    </span>
  );
}

/* ─── PM case study renderer ──────────────────────────────────────── */

function PMCaseStudySection({ pm }: { pm: PMCaseStudy }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>

      {/* Product Vision / Mission / USP */}
      {(pm.productVision || pm.productMission || pm.usp) && (
        <PMSection>
          <SectionHeader label="Product Definition" title="Vision, Mission & Differentiator" />
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {pm.productVision && (
              <div>
                <p style={{ ...LABEL, marginBottom: 8, color: "var(--forest)" }}>Vision</p>
                <p style={{ ...PROSE, fontStyle: "italic", fontSize: 16, borderLeft: "3px solid var(--coral)", paddingLeft: 20 }}>
                  "{pm.productVision}"
                </p>
              </div>
            )}
            {pm.productMission && (
              <div>
                <p style={{ ...LABEL, marginBottom: 8, color: "var(--forest)" }}>Mission</p>
                <p style={PROSE}>{pm.productMission}</p>
              </div>
            )}
            {pm.usp && (
              <div>
                <p style={{ ...LABEL, marginBottom: 8, color: "var(--forest)" }}>Differentiator</p>
                <p style={PROSE}>{pm.usp}</p>
              </div>
            )}
          </div>
        </PMSection>
      )}

      {/* Problem Statement & HMW */}
      {(pm.problemStatement || pm.hmw) && (
        <PMSection>
          <SectionHeader label="Problem" title="Problem Statement" />
          {pm.problemStatement && (
            <div style={{ background: "rgba(255,140,107,0.08)", border: "1px solid rgba(255,140,107,0.2)", borderRadius: 12, padding: "24px 28px", marginBottom: pm.hmw ? 24 : 0 }}>
              <p style={PROSE}>{pm.problemStatement}</p>
            </div>
          )}
          {pm.hmw && (
            <div style={{ background: "var(--forest)", borderRadius: 12, padding: "24px 28px" }}>
              <p style={{ ...LABEL, color: "var(--coral)", marginBottom: 12 }}>How Might We</p>
              <p style={{ ...PROSE, color: "rgba(255,247,232,0.85)", fontStyle: "italic" }}>"{pm.hmw}"</p>
            </div>
          )}
        </PMSection>
      )}

      {/* Goals table */}
      {pm.goalsTable && pm.goalsTable.length > 0 && (
        <PMSection>
          <SectionHeader label="Goals & Solutions" title="Who, What & How" />
          <div style={{ overflowX: "auto" as const, borderRadius: 12, border: "1px solid var(--border)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
              <thead style={{ background: "var(--forest)" }}>
                <tr>
                  <th style={{ ...TABLE_TH, color: "var(--coral)" }}>Who</th>
                  <th style={{ ...TABLE_TH, color: "var(--coral)" }}>Goal</th>
                  <th style={{ ...TABLE_TH, color: "var(--coral)" }}>Solution</th>
                </tr>
              </thead>
              <tbody>
                {pm.goalsTable.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "var(--white)" : "rgba(22,33,23,0.025)" }}>
                    <td style={{ ...TABLE_TD, fontWeight: 500, color: "var(--forest)", minWidth: 120 }}>{row.who}</td>
                    <td style={TABLE_TD}>{row.goal}</td>
                    <td style={TABLE_TD}>{row.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PMSection>
      )}

      {/* Market Research */}
      {(pm.marketLandscape || pm.marketStats) && (
        <PMSection>
          <SectionHeader label="Market Research" title="Market Landscape" />
          {pm.marketLandscape && <p style={{ ...PROSE, marginBottom: pm.marketStats ? 24 : 0 }}>{pm.marketLandscape}</p>}
          {pm.marketStats && pm.marketStats.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {pm.marketStats.map((stat, i) => (
                <div key={i} style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 10, padding: "20px 22px", borderLeft: "3px solid var(--coral)" }}>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--fm)" }}>{stat}</p>
                </div>
              ))}
            </div>
          )}
        </PMSection>
      )}

      {/* Competitive Analysis */}
      {pm.competitorRows && pm.competitorRows.length > 0 && pm.competitors && (
        <PMSection>
          <SectionHeader label="Competitive Analysis" title="How We Compare" />
          {pm.biggestChallenge && (
            <div style={{ background: "rgba(255,140,107,0.07)", borderRadius: 10, padding: "16px 20px", marginBottom: 24 }}>
              <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 6 }}>Biggest Competitor</p>
              <p style={{ fontSize: 14, color: "var(--fm)" }}>{pm.biggestChallenge}</p>
            </div>
          )}
          <div style={{ overflowX: "auto" as const, borderRadius: 12, border: "1px solid var(--border)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
              <thead style={{ background: "var(--forest)" }}>
                <tr>
                  <th style={TABLE_TH}>Feature</th>
                  {pm.competitors.map((c) => (
                    <th key={c} style={TABLE_TH}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pm.competitorRows.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "var(--white)" : "rgba(22,33,23,0.025)" }}>
                    <td style={{ ...TABLE_TD, fontWeight: 600, color: "var(--forest)", minWidth: 140 }}>{row.feature}</td>
                    {pm.competitors!.map((c) => (
                      <td key={c} style={{ ...TABLE_TD, minWidth: 160 }}>{row.values[c] ?? "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pm.marketOpening && (
            <div style={{ marginTop: 20, background: "var(--forest)", borderRadius: 10, padding: "20px 24px" }}>
              <p style={{ ...LABEL, color: "var(--coral)", marginBottom: 8 }}>Market Opening</p>
              <p style={{ ...PROSE, color: "rgba(255,247,232,0.8)" }}>{pm.marketOpening}</p>
            </div>
          )}
        </PMSection>
      )}

      {/* User Research */}
      {(pm.userResearchWho || pm.userResearchInsights) && (
        <PMSection>
          <SectionHeader label="User Research" title="Who We Spoke To & What We Learned" />
          {pm.userResearchWho && (
            <div style={{ marginBottom: 20 }}>
              <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 8 }}>Research Participants</p>
              <p style={PROSE}>{pm.userResearchWho}</p>
            </div>
          )}
          {pm.userResearchInsights && (
            <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 12, padding: "24px 28px" }}>
              <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 12 }}>Key Insights</p>
              <p style={PROSE}>{pm.userResearchInsights}</p>
            </div>
          )}
        </PMSection>
      )}

      {/* Personas */}
      {pm.personas && pm.personas.length > 0 && (
        <PMSection>
          <SectionHeader label="User Personas" title="Who We're Designing For" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {pm.personas.map((persona, i) => (
              <div key={i} style={{ ...CARD, borderTop: "3px solid var(--coral)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--forest)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                    👤
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 600, color: "var(--forest)", marginBottom: 2 }}>{persona.name}</p>
                    <p style={{ fontSize: 12, color: "var(--tm)", fontStyle: "italic" }}>{persona.role}</p>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 4 }}>Mindset</p>
                    <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--fm)" }}>{persona.mindset}</p>
                  </div>
                  {persona.behaviours && (
                    <div>
                      <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 4 }}>Behaviours</p>
                      <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--fm)" }}>{persona.behaviours}</p>
                    </div>
                  )}
                  <div>
                    <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 4 }}>Goals</p>
                    <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--fm)" }}>{persona.goals}</p>
                  </div>
                  <div style={{ background: "rgba(255,140,107,0.08)", borderRadius: 8, padding: "12px 16px" }}>
                    <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 4 }}>Pain Points</p>
                    <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--fm)" }}>{persona.painPoints}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </PMSection>
      )}

      {/* MVP Features */}
      {pm.mvpFeatures && pm.mvpFeatures.length > 0 && (
        <PMSection>
          <SectionHeader label="Feature Prioritisation" title="MVP Feature Set" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {pm.mvpFeatures.map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "16px 20px", background: "var(--white)", borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ flexShrink: 0, paddingTop: 2 }}>
                  <PriorityBadge priority={f.priority} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--fm)", fontWeight: 500 }}>{f.feature}</p>
                  {f.why && <p style={{ fontSize: 12, color: "var(--tm)", marginTop: 4, lineHeight: 1.5 }}>{f.why}</p>}
                </div>
              </div>
            ))}
          </div>
        </PMSection>
      )}

      {/* User Flow */}
      {pm.userFlow && (
        <PMSection>
          <SectionHeader label="User Flow" title="End-to-End Journey" />
          <div style={{ background: "var(--forest)", borderRadius: 12, padding: "28px 32px" }}>
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 0, alignItems: "center" }}>
              {pm.userFlow.split("→").map((step, i, arr) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 0 }}>
                  <div style={{ background: "rgba(255,187,166,0.15)", border: "1px solid rgba(255,187,166,0.3)", borderRadius: 8, padding: "8px 14px", margin: "6px 0" }}>
                    <span style={{ fontSize: 12, color: "rgba(255,247,232,0.9)", lineHeight: 1.4, display: "block" }}>{step.trim()}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <span style={{ color: "var(--coral)", fontSize: 14, margin: "0 6px", flexShrink: 0 }}>→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </PMSection>
      )}

      {/* Success Metrics */}
      {pm.successMetrics && pm.successMetrics.length > 0 && (
        <PMSection>
          <SectionHeader label="Success Metrics" title="How We Measure Impact" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
            {pm.successMetrics.map((m, i) => (
              <div key={i} style={{ ...CARD, borderTop: "3px solid var(--cv)" }}>
                <p style={{ ...LABEL, color: "var(--cv)", marginBottom: 8 }}>{m.category}</p>
                <p style={{ fontSize: 14, fontWeight: 600, color: "var(--forest)", marginBottom: m.detail ? 8 : 0 }}>{m.metric}</p>
                {m.detail && <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--tm)" }}>{m.detail}</p>}
              </div>
            ))}
          </div>
        </PMSection>
      )}

      {/* Key Decisions */}
      {pm.keyDecisions && pm.keyDecisions.length > 0 && (
        <PMSection>
          <SectionHeader label="Trade-offs" title="Key Decisions & Trade-offs" />
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {pm.keyDecisions.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "18px 22px", background: "var(--white)", borderRadius: 10, border: "1px solid var(--border)" }}>
                <span style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--forest)", color: "var(--coral)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1, fontFamily: "'JetBrains Mono', monospace" }}>{i + 1}</span>
                <p style={{ fontSize: 14, lineHeight: 1.75, color: "var(--fm)" }}>{d}</p>
              </div>
            ))}
          </div>
        </PMSection>
      )}

      {/* Key Learnings */}
      {pm.keyLearnings && pm.keyLearnings.length > 0 && (
        <PMSection>
          <SectionHeader label="Reflections" title="Key Learnings" />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {pm.keyLearnings.map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "20px 24px", background: "rgba(22,33,23,0.03)", borderRadius: 10, border: "1px solid var(--border)", borderLeft: "3px solid var(--coral)" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>💡</span>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: "var(--fm)" }}>{l}</p>
              </div>
            ))}
          </div>
        </PMSection>
      )}

      {/* Next Steps */}
      {pm.nextSteps && pm.nextSteps.length > 0 && (
        <PMSection border={false}>
          <SectionHeader label="What's Next" title="Next Steps" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {pm.nextSteps.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 18px", background: "var(--white)", borderRadius: 10, border: "1px solid var(--border)" }}>
                <span style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(255,140,107,0.15)", color: "var(--cv)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0, marginTop: 2 }}>{i + 1}</span>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "var(--fm)" }}>{s}</p>
              </div>
            ))}
          </div>
        </PMSection>
      )}

      {/* External links */}
      {(pm.figmaUrl || pm.prdUrl || pm.presentationUrl) && (
        <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 12, paddingTop: 8 }}>
          {pm.figmaUrl && (
            <a href={pm.figmaUrl} target="_blank" rel="noopener noreferrer" className="btn-coral" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              View in Figma <ArrowUpRight size={13} strokeWidth={2.5} />
            </a>
          )}
          {pm.prdUrl && (
            <a href={pm.prdUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              Read the PRD <ArrowUpRight size={13} strokeWidth={2.5} />
            </a>
          )}
          {pm.presentationUrl && (
            <a href={pm.presentationUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              View Presentation <ArrowUpRight size={13} strokeWidth={2.5} />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── main page ──────────────────────────────────────────────────── */

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];

  const isPM = !!p.pm;

  return (
    <>
      <Nav />
      <main style={{ background: "var(--bg)", minHeight: "100vh" }}>

        {/* ─── Hero ───────────────────────────────────────────────── */}
        <section style={{ background: "var(--forest)", paddingTop: 110, paddingBottom: 64 }}>
          <div className="wrap">
            <Link href="/portfolio" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, color: "rgba(255,247,232,0.55)", textDecoration: "none", marginBottom: 32, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em" }}>
              ← All projects
            </Link>

            {/* Category + tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--coral)" }}>{p.index}</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,247,232,0.4)" }}>·</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,247,232,0.55)" }}>{p.category}</span>
              {isPM && p.pm!.tags.map((tag) => (
                <span key={tag} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,187,166,0.5)", border: "1px solid rgba(255,187,166,0.2)", borderRadius: 100, padding: "1px 8px" }}>
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="f-serif" style={{ fontSize: "clamp(2.5rem,5vw,4.5rem)", color: "var(--bg)", fontWeight: 500, lineHeight: 1.1, marginBottom: 20 }}>
              {p.name}
            </h1>
            <p style={{ fontSize: 17, color: "rgba(255,247,232,0.65)", maxWidth: 580, lineHeight: 1.75 }}>{p.tagline}</p>

            {/* Meta row */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 32, marginTop: 40, paddingTop: 32, borderTop: "1px solid rgba(255,247,232,0.1)" }}>
              <div>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,247,232,0.35)", marginBottom: 6 }}>Client</p>
                <p style={{ fontSize: 14, color: "var(--bg)" }}>{p.client}</p>
              </div>
              {isPM && (
                <div>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,247,232,0.35)", marginBottom: 6 }}>Role</p>
                  <p style={{ fontSize: 14, color: "var(--bg)" }}>{p.pm!.role}</p>
                </div>
              )}
              {isPM && p.pm!.industry && (
                <div>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,247,232,0.35)", marginBottom: 6 }}>Industry</p>
                  <p style={{ fontSize: 14, color: "var(--bg)" }}>{p.pm!.industry.join(", ")}</p>
                </div>
              )}
              {!isPM && (
                <div>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,247,232,0.35)", marginBottom: 6 }}>Stack</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.stack.map((s) => (
                      <span key={s} style={{ padding: "3px 10px", borderRadius: 100, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, border: "1px solid rgba(255,187,166,0.3)", color: "var(--coral)" }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {p.url && (
                <div style={{ marginLeft: "auto" }}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-coral" style={{ textAlign: "center", justifyContent: "center", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    {isPM ? "View case study" : "Visit live site"}
                    <ArrowUpRight size={14} strokeWidth={2.5} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ─── Image gallery ──────────────────────────────────────── */}
        {p.images && p.images.length > 0 && (
          <section style={{ background: "var(--white)", padding: "64px 0" }}>
            <div className="wrap">
              {p.images.length === 1 ? (
                /* Single image — full width */
                <div style={{ borderRadius: 14, overflow: "hidden", maxHeight: 560, background: `linear-gradient(135deg, ${p.accentColor}35, ${p.accentColor}15)` }}>
                  <img src={`/portfolio/${p.slug}/${p.images[0]}`} alt={`${p.name} — key visual`} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.imagePosition ?? "top", display: "block" }} />
                </div>
              ) : (
                /* Multi-image: first image full-width, then each extra image stacked full-width below */
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ borderRadius: 14, overflow: "hidden", maxHeight: 560, background: `linear-gradient(135deg, ${p.accentColor}35, ${p.accentColor}15)` }}>
                    <img src={`/portfolio/${p.slug}/${p.images[0]}`} alt={`${p.name} — key visual`} style={{ width: "100%", objectFit: "cover", objectPosition: p.imagePosition ?? "top", display: "block" }} />
                  </div>
                  {p.images.slice(1).map((img, n) => (
                    <div key={n} style={{ borderRadius: 14, overflow: "hidden", background: `linear-gradient(135deg, ${p.accentColor}20, ${p.accentColor}08)` }}>
                      <img src={`/portfolio/${p.slug}/${img}`} alt={`${p.name} — visual ${n + 2}`} style={{ width: "100%", objectFit: "contain", display: "block" }} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ─── Main content ───────────────────────────────────────── */}
        <section className="section">
          <div className="wrap">
            {isPM ? (
              /* PM case study: full-width rich layout */
              <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 80, alignItems: "start" }} className="case-grid">

                {/* Left: rich PM sections */}
                <div>
                  {/* Brief overview up top */}
                  <div style={{ marginBottom: 56, paddingBottom: 56, borderBottom: "1px solid var(--border)" }}>
                    <p style={LABEL}>Overview</p>
                    <p style={{ ...PROSE, fontSize: 16 }}>{p.description}</p>
                    {p.clientBackground && (
                      <p style={{ ...PROSE, marginTop: 20 }}>{p.clientBackground}</p>
                    )}
                  </div>

                  {/* All PM sections */}
                  <PMCaseStudySection pm={p.pm!} />
                </div>

                {/* Right: sticky sidebar */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20, position: "sticky", top: 100 }}>
                  {/* Role card */}
                  <div style={DARK_CARD}>
                    <p style={{ ...LABEL, color: "var(--coral)", marginBottom: 12 }}>Role</p>
                    <p style={{ fontSize: 14, color: "rgba(255,247,232,0.9)" }}>{p.pm!.role}</p>
                    {p.pm!.industry && (
                      <>
                        <p style={{ ...LABEL, color: "rgba(255,187,166,0.6)", marginTop: 20, marginBottom: 8 }}>Industry</p>
                        <p style={{ fontSize: 13, color: "rgba(255,247,232,0.7)" }}>{p.pm!.industry.join(" · ")}</p>
                      </>
                    )}
                  </div>

                  {/* Skills */}
                  <div style={CARD}>
                    <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 16 }}>Skills Applied</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {p.skills.map((s) => (
                        <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--cv)", flexShrink: 0 }} />
                          <span style={{ fontSize: 13, color: "var(--fm)" }}>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tools */}
                  <div style={CARD}>
                    <p style={{ ...LABEL, color: "var(--forest)", marginBottom: 16 }}>Tools</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {p.stack.map((s) => (
                        <span key={s} style={{ padding: "4px 10px", borderRadius: 100, fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.08em", border: "1px solid var(--border)", color: "var(--fm)" }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* External links */}
                  {p.pm!.figmaUrl && (
                    <a href={p.pm!.figmaUrl} target="_blank" rel="noopener noreferrer" className="btn-coral" style={{ textAlign: "center", justifyContent: "center", display: "flex", alignItems: "center", gap: 6 }}>
                      View in Figma <ArrowUpRight size={13} strokeWidth={2.5} />
                    </a>
                  )}
                  {p.pm!.prdUrl && (
                    <a href={p.pm!.prdUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ textAlign: "center", justifyContent: "center", display: "flex", alignItems: "center", gap: 6 }}>
                      Read the PRD <ArrowUpRight size={13} strokeWidth={2.5} />
                    </a>
                  )}
                  {p.pm!.presentationUrl && (
                    <a href={p.pm!.presentationUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ textAlign: "center", justifyContent: "center", display: "flex", alignItems: "center", gap: 6 }}>
                      View Deck <ArrowUpRight size={13} strokeWidth={2.5} />
                    </a>
                  )}

                  <a href="https://calendar.app.google/gfnjoVQnD3wYwxdE7" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ textAlign: "center", justifyContent: "center" }}>
                    Work with me
                  </a>
                </div>
              </div>
            ) : (
              /* Standard project: existing 2-col layout */
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 80, alignItems: "start" }} className="case-grid">
                <div style={{ display: "flex", flexDirection: "column", gap: 52 }}>
                  <div>
                    <p className="label" style={{ marginBottom: 16 }}>Overview</p>
                    <p style={{ fontSize: 16, lineHeight: 1.85, color: "var(--fm)" }}>{p.description}</p>
                  </div>
                  <div>
                    <p className="label" style={{ marginBottom: 16 }}>Client Background</p>
                    <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--fm)" }}>{p.clientBackground}</p>
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(255,140,107,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                        <span style={{ fontSize: 16 }}>⚡</span>
                      </div>
                      <div>
                        <p className="label" style={{ marginBottom: 12 }}>The Challenge</p>
                        <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--fm)" }}>{p.challenge}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(22,33,23,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                        <span style={{ fontSize: 16 }}>🔧</span>
                      </div>
                      <div>
                        <p className="label" style={{ marginBottom: 12 }}>The Solution</p>
                        <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--fm)" }}>{p.solution}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="label" style={{ marginBottom: 20 }}>Results</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {p.results.map((r, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "16px 20px", background: "var(--white)", borderRadius: 10, border: "1px solid var(--border)" }}>
                          <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--cv)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
                          <p style={{ fontSize: 14, lineHeight: 1.7, color: "var(--fm)" }}>{r}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div style={{ display: "flex", flexDirection: "column", gap: 28, position: "sticky", top: 100 }}>
                  <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 14, padding: 28 }}>
                    <p className="label" style={{ marginBottom: 20 }}>Skills applied</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {p.skills.map((s) => (
                        <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--cv)", flexShrink: 0 }} />
                          <span style={{ fontSize: 13, color: "var(--fm)" }}>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ background: "var(--forest)", borderRadius: 14, padding: 28 }}>
                    <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--coral)", marginBottom: 16 }}>Tech Stack</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {p.stack.map((s) => (
                        <span key={s} style={{ padding: "5px 12px", borderRadius: 100, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, border: "1px solid rgba(255,187,166,0.25)", color: "var(--coral)" }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-coral" style={{ textAlign: "center", justifyContent: "center" }}>
                      Visit live site <ArrowUpRight size={14} strokeWidth={2.5} />
                    </a>
                  )}
                  <a href="https://calendar.app.google/gfnjoVQnD3wYwxdE7" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ textAlign: "center", justifyContent: "center" }}>
                    Work with me
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ─── Prev / Next ────────────────────────────────────────── */}
        <section className="section-sm" style={{ background: "var(--white)", borderTop: "1px solid var(--border)" }}>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
            {prev ? (
              <Link href={`/portfolio/${prev.slug}`} style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--tm)" }}>← Previous</span>
                <span className="f-serif" style={{ fontSize: 18, color: "var(--forest)" }}>{prev.name}</span>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/portfolio/${next.slug}`} style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: 4, textAlign: "right" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--tm)" }}>Next →</span>
                <span className="f-serif" style={{ fontSize: 18, color: "var(--forest)" }}>{next.name}</span>
              </Link>
            ) : <div />}
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .case-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .case-grid > div:last-child { position: static !important; }
          .gallery-grid { grid-template-columns: 1fr !important; }
          .gallery-grid > div:first-child { grid-column: 1 !important; }
        }
      `}</style>
    </>
  );
}
