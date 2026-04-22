// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
import { useState } from "react";

const stages = [
  {
    id: "01",
    label: "Awareness",
    action: "Learns about RMIS via ministry circular; visits homepage",
    touchpoint: "Ministry circular, RMIS homepage",
    emotion: "Curious",
    emotionScore: 3,
    emotionEmoji: "🤔",
    painPoint: "Homepage doesn't explain who should register or how",
    opportunity: "Add onboarding banner with step-by-step process overview",
    color: "#6C63FF",
  },
  {
    id: "02",
    label: "Registration",
    action: "Fills in company details and corporate email on registration form",
    touchpoint: "RMIS registration form",
    emotion: "Nervous",
    emotionScore: 2,
    emotionEmoji: "😟",
    painPoint: "Validation errors only shown on submit; no inline hints",
    opportunity: "Real-time inline validation with tooltips per field",
    color: "#FF6B6B",
  },
  {
    id: "03",
    label: "Email Verification",
    action: "Receives verification email and clicks link to confirm address",
    touchpoint: "Email inbox, verification page",
    emotion: "Anticipatory",
    emotionScore: 4,
    emotionEmoji: "🤞",
    painPoint: "Email lands in spam; no resend option in-app",
    opportunity: "Prominent resend button with spam-folder guidance",
    color: "#4ECDC4",
  },
  {
    id: "04",
    label: "Pending Review",
    action: "Logs in to see 'Pending' status; waits for admin approval",
    touchpoint: "Company dashboard, email",
    emotion: "Anxious",
    emotionScore: 2,
    emotionEmoji: "😰",
    painPoint: "Static 'Pending' — no timeline, no progress steps",
    opportunity: "Multi-step tracker: Submitted → Under Review → Approved",
    color: "#FF6B6B",
  },
  {
    id: "05",
    label: "Admin Approval",
    action: "Receives notification that company is approved with quota assigned",
    touchpoint: "Email notification, dashboard",
    emotion: "Relieved",
    emotionScore: 5,
    emotionEmoji: "😌",
    painPoint: "Approval email doesn't state quota amount or effective date",
    opportunity: "Rich approval email with quota, date, and next steps",
    color: "#A8E063",
  },
  {
    id: "06",
    label: "Quota Request",
    action: "Submits quota request specifying quantity from remaining balance",
    touchpoint: "Quota form, balance display",
    emotion: "Confident",
    emotionScore: 4,
    emotionEmoji: "💪",
    painPoint: "Remaining balance not visible while filling the form",
    opportunity: "Live balance counter beside quantity field with cap enforcement",
    color: "#4ECDC4",
  },
  {
    id: "07",
    label: "Ministry Review",
    action: "Waits for ministry officer to review and process the request",
    touchpoint: "Dashboard status indicator",
    emotion: "Anxious",
    emotionScore: 2,
    emotionEmoji: "😰",
    painPoint: "No ETA; no visibility into whether request has been seen",
    opportunity: '"Viewed by officer" indicator + avg. processing time stat',
    color: "#FF6B6B",
  },
  {
    id: "08",
    label: "Outcome",
    action: "Receives approval or rejection; quota deducted or reason shown",
    touchpoint: "Email notification, quota history",
    emotion: "Mixed",
    emotionScore: 3,
    emotionEmoji: "😐",
    painPoint: "Rejections lack specific reasons; no balance update on approval",
    opportunity: "Detailed rejection reasons + post-deduction balance immediately",
    color: "#6C63FF",
  },
];

const emotionToY = (score) => {
  // score 1-5, higher = happier = higher on chart
  const map = { 1: 85, 2: 70, 3: 50, 4: 30, 5: 15 };
  return map[score] ?? 50;
};

export default function RMISJourneyMap() {
  const [activeStage, setActiveStage] = useState(null);

  const svgWidth = 900;
  const svgHeight = 160;
  const padX = 50;
  const stageW = (svgWidth - padX * 2) / (stages.length - 1);

  const points = stages.map((s, i) => ({
    x: padX + i * stageW,
    y: (svgHeight * emotionToY(s.emotionScore)) / 100,
  }));

  const pathD = points
    .map((p, i) =>
      i === 0
        ? `M ${p.x} ${p.y}`
        : `C ${points[i - 1].x + stageW / 2} ${points[i - 1].y}, ${p.x - stageW / 2} ${p.y}, ${p.x} ${p.y}`
    )
    .join(" ");

  const active = activeStage !== null ? stages[activeStage] : null;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0a1a 0%, #0f0f2e 40%, #0a1628 100%)",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        padding: "40px 20px",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        
        * { box-sizing: border-box; }

        .stage-card {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          cursor: pointer;
        }
        .stage-card:hover {
          transform: translateY(-4px);
        }
        .stage-card.active {
          transform: translateY(-6px);
        }
        .dot-pulse {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.15); }
        }
        .fade-in {
          animation: fadeIn 0.4s ease forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .path-glow {
          filter: drop-shadow(0 0 6px rgba(108, 99, 255, 0.8));
        }
        .title-glow {
          text-shadow: 0 0 40px rgba(108,99,255,0.4);
        }
        .tag {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(108,99,255,0.12)",
            border: "1px solid rgba(108,99,255,0.3)",
            borderRadius: 30,
            padding: "6px 18px",
            marginBottom: 16,
          }}
        >
          <span style={{ width: 8, height: 8, background: "#6C63FF", borderRadius: "50%", display: "inline-block" }} className="dot-pulse" />
          <span style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", color: "#9D97F5", letterSpacing: 1.5, textTransform: "uppercase" }}>
            UX Research · Company Portal
          </span>
        </div>
        <h1
          className="title-glow"
          style={{
            fontSize: "clamp(24px, 4vw, 42px)",
            fontWeight: 710,
            margin: 0,
            letterSpacing: "-1px",
            // background: "linear-gradient(90deg, #fff 0%, #a5b4fc 50%, #6C63FF 100%)",
            // WebkitBackgroundClip: "text",
            // WebkitTextFillColor: "transparent"
            color: "#ffffff",
            textShadow: "0 0 60px rgba(108,99,255,0.8), 0 2px 4px rgba(0,0,0,0.8)"
          }}
        >
          RMIS Company User Journey
        </h1>
        <p style={{ color: "rgba(255,255,255,0.4)", marginTop: 10, fontSize: 14, fontWeight: 300 }}>
          Click any stage to explore pain points &amp; opportunities
        </p>
      </div>

      {/* Emotion Curve */}
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto 40px",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20,
          padding: "24px 20px 12px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Y-axis labels */}
        <div style={{ position: "absolute", left: 10, top: 20, bottom: 30, display: "flex", flexDirection: "column", justifyContent: "space-between", pointerEvents: "none" }}>
          {["😄", "🙂", "😐", "😟", "😢"].map((e, i) => (
            <span key={i} style={{ fontSize: 14, opacity: 0.5 }}>{e}</span>
          ))}
        </div>

        <svg width="100%" viewBox={`0 0 ${svgWidth} ${svgHeight}`} style={{ overflow: "visible" }}>
          {/* Grid lines */}
          {[15, 30, 50, 70, 85].map((pct, i) => (
            <line
              key={i}
              x1={padX} y1={(svgHeight * pct) / 100}
              x2={svgWidth - padX} y2={(svgHeight * pct) / 100}
              stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 6"
            />
          ))}

          {/* Gradient fill under curve */}
          <defs>
            <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6C63FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6C63FF" />
              <stop offset="50%" stopColor="#4ECDC4" />
              <stop offset="100%" stopColor="#6C63FF" />
            </linearGradient>
          </defs>

          <path
            d={`${pathD} L ${points[points.length - 1].x} ${svgHeight} L ${points[0].x} ${svgHeight} Z`}
            fill="url(#curveGrad)"
          />

          <path
            d={pathD}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="2.5"
            className="path-glow"
          />

          {/* Dots */}
          {points.map((p, i) => (
            <g key={i} onClick={() => setActiveStage(activeStage === i ? null : i)} style={{ cursor: "pointer" }}>
              <circle cx={p.x} cy={p.y} r={activeStage === i ? 10 : 7} fill={stages[i].color} opacity={0.2} />
              <circle cx={p.x} cy={p.y} r={activeStage === i ? 6 : 5} fill={stages[i].color} stroke="#0a0a1a" strokeWidth="2" />
              <text x={p.x} y={p.y - 16} textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.6)" style={{ userSelect: "none" }}>
                {stages[i].emotionEmoji}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Stage cards */}
      <div
        className="scrollbar-hide"
        style={{
          display: "flex",
          gap: 12,
          maxWidth: 960,
          margin: "0 auto 32px",
          overflowX: "auto",
          paddingBottom: 8,
        }}
      >
        {stages.map((stage, i) => (
          <div
            key={i}
            className={`stage-card ${activeStage === i ? "active" : ""}`}
            onClick={() => setActiveStage(activeStage === i ? null : i)}
            style={{
              minWidth: 100,
              flex: "0 0 auto",
              background: activeStage === i
                ? `linear-gradient(135deg, ${stage.color}22, ${stage.color}11)`
                : "rgba(255,255,255,0.04)",
              border: `1px solid ${activeStage === i ? stage.color + "66" : "rgba(255,255,255,0.08)"}`,
              borderRadius: 14,
              padding: "14px 12px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 20, marginBottom: 6 }}>{stage.emotionEmoji}</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: stage.color, marginBottom: 4, letterSpacing: 1 }}>
              {stage.id}
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#fff", lineHeight: 1.3 }}>
              {stage.label}
            </div>
            <div style={{ marginTop: 8 }}>
              <span
                style={{
                  display: "inline-block",
                  width: 6, height: 6,
                  borderRadius: "50%",
                  background: stage.emotionScore >= 4 ? "#A8E063" : stage.emotionScore <= 2 ? "#FF6B6B" : "#FFD93D",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Detail panel */}
      {
        active && (
          <div
            className="fade-in"
            style={{
              maxWidth: 960,
              margin: "0 auto",
              background: `linear-gradient(135deg, ${active.color}10, rgba(255,255,255,0.03))`,
              border: `1px solid ${active.color}33`,
              borderRadius: 20,
              padding: "28px 32px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 24,
            }}
          >
            <div>
              <div style={{ marginBottom: 12 }}>
                <span className="tag" style={{ background: `${active.color}22`, color: active.color, border: `1px solid ${active.color}44` }}>
                  {active.id} · {active.label}
                </span>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.6, margin: 0 }}>
                {active.action}
              </p>
              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "rgba(255,255,255,0.3)", marginBottom: 6 }}>Touchpoint</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>📋 {active.touchpoint}</div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "rgba(255,255,255,0.3)", marginBottom: 10 }}>Pain Point</div>
              <div
                style={{
                  background: "rgba(255,107,107,0.1)",
                  border: "1px solid rgba(255,107,107,0.2)",
                  borderRadius: 12,
                  padding: "14px 16px",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.6,
                }}
              >
                <span style={{ color: "#FF6B6B", marginRight: 6 }}>✕</span>
                {active.painPoint}
              </div>
              <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 22 }}>{active.emotionEmoji}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{active.emotion}</div>
                  <div style={{ display: "flex", gap: 3, marginTop: 4 }}>
                    {[1, 2, 3, 4, 5].map(n => (
                      <div key={n} style={{ width: 14, height: 4, borderRadius: 2, background: n <= active.emotionScore ? active.color : "rgba(255,255,255,0.1)" }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "rgba(255,255,255,0.3)", marginBottom: 10 }}>Opportunity</div>
              <div
                style={{
                  background: "rgba(168,224,99,0.08)",
                  border: "1px solid rgba(168,224,99,0.2)",
                  borderRadius: 12,
                  padding: "14px 16px",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.6,
                }}
              >
                <span style={{ color: "#A8E063", marginRight: 6 }}>💡</span>
                {active.opportunity}
              </div>
            </div>
          </div>
        )
      }

      {/* Legend */}
      <div style={{ maxWidth: 960, margin: "24px auto 0", display: "flex", justifyContent: "center", gap: 24 }}>
        {[{ color: "#A8E063", label: "Positive" }, { color: "#FFD93D", label: "Neutral" }, { color: "#FF6B6B", label: "Negative" }].map(l => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color }} />
            {l.label}
          </div>
        ))}
      </div>
    </div >
  );
}
