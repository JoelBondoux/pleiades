"use client";

import { FormEvent, useMemo, useState } from "react";

type Star = {
  id: string;
  name: string;
  subtitle: string;
  temperature: string;
  magnitude: string;
  note: string;
  x: number;
  y: number;
  size: number;
};

const stars: Star[] = [
  { id: "alcyone", name: "Alcyone", subtitle: "The anchor", temperature: "12,258 K", magnitude: "2.87 mag", note: "The brightest point in the cluster and the easiest place to begin.", x: 47, y: 49, size: 22 },
  { id: "atlas", name: "Atlas", subtitle: "The bearer", temperature: "13,446 K", magnitude: "3.62 mag", note: "A brilliant blue-white pair that gives this project its lineage.", x: 72, y: 65, size: 18 },
  { id: "pleione", name: "Pleione", subtitle: "The restless one", temperature: "11,682 K", magnitude: "5.05 mag", note: "Close to Atlas, variable and rewarding when the air is especially still.", x: 77, y: 70, size: 11 },
  { id: "maia", name: "Maia", subtitle: "The quiet light", temperature: "12,550 K", magnitude: "3.87 mag", note: "A clean eastern marker with a faint veil of reflected starlight.", x: 57, y: 33, size: 16 },
  { id: "electra", name: "Electra", subtitle: "The spark", temperature: "13,000 K", magnitude: "3.70 mag", note: "One of the cluster’s sharpest points in modest binoculars.", x: 33, y: 42, size: 17 },
  { id: "merope", name: "Merope", subtitle: "The veil", temperature: "14,550 K", magnitude: "4.18 mag", note: "Wrapped in a subtle reflection nebula under genuinely dark skies.", x: 40, y: 61, size: 15 },
  { id: "taygeta", name: "Taygeta", subtitle: "The northern guide", temperature: "13,400 K", magnitude: "4.30 mag", note: "A useful orientation point at the upper edge of the familiar pattern.", x: 51, y: 22, size: 14 },
];

const observingModes = {
  naked: { label: "Naked eye", reading: "6 of 7", detail: "Let your eyes adapt for 20 minutes. Look slightly beside the cluster, not directly at it." },
  binoculars: { label: "Binoculars", reading: "30+ stars", detail: "A 7×50 field keeps the entire cluster together and begins to reveal its blue-white depth." },
  telescope: { label: "Telescope", reading: "Fine detail", detail: "Use low magnification. The pleasure is the cluster as a whole, not a single enlarged point." },
};

type Mode = keyof typeof observingModes;

export default function Home() {
  const [selectedId, setSelectedId] = useState("alcyone");
  const [mode, setMode] = useState<Mode>("naked");
  const [joined, setJoined] = useState(false);
  const selected = useMemo(() => stars.find((star) => star.id === selectedId) ?? stars[0], [selectedId]);

  function submitJournal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setJoined(true);
  }

  return (
    <main>
      <section className="hero" id="top">
        <nav className="site-nav" aria-label="Primary navigation">
          <a className="wordmark" href="#top" aria-label="Pleiades home">
            <span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span>
            PLEIADES
          </a>
          <div className="nav-links">
            <a href="#tonight">Tonight</a>
            <a href="#field-notes">Field notes</a>
            <a className="nav-cta" href="#journal">Join the journal <span aria-hidden="true">↗</span></a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Field notes for looking up · 31 July 2026</p>
            <h1>Seven quiet signals.<br />One night sky.</h1>
            <p className="lede">Pleiades is a small, tactile observing companion: part field guide, part ritual, and a reminder that wonder rarely needs a screen.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#tonight">Plan tonight <span aria-hidden="true">→</span></a>
              <button className="text-button" type="button" onClick={() => setSelectedId("atlas")}>Find Atlas</button>
            </div>
            <p className="demo-note">Forecast readings are illustrative demo data.</p>
          </div>

          <div className="sky-shell" aria-label="Interactive map of seven Pleiades stars">
            <div className="sky-orbit orbit-one" />
            <div className="sky-orbit orbit-two" />
            <p className="sky-label sky-label-top">M45 · TAURUS</p>
            <p className="sky-label sky-label-side">410 LY</p>
            <div className="constellation">
              {stars.map((star) => (
                <button
                  key={star.id}
                  type="button"
                  className={`star-button${selectedId === star.id ? " selected" : ""}`}
                  style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size }}
                  onClick={() => setSelectedId(star.id)}
                  aria-label={`Select ${star.name}`}
                  aria-pressed={selectedId === star.id}
                >
                  <span />
                </button>
              ))}
            </div>
            <div className="star-card" aria-live="polite">
              <div><p>{selected.subtitle}</p><h2>{selected.name}</h2></div>
              <div className="star-stats"><span>{selected.temperature}</span><span>{selected.magnitude}</span></div>
              <p className="star-note">{selected.note}</p>
            </div>
            <p className="sky-instruction">Select a star to read its field note</p>
          </div>
        </div>

        <div className="hero-footer" aria-label="Tonight at a glance">
          <div><span>01</span><strong>Best after</strong><b>22:14</b></div>
          <div><span>02</span><strong>Sky clarity</strong><b>89%</b></div>
          <div><span>03</span><strong>Moon</strong><b>Low interference</b></div>
          <div><span>04</span><strong>Look</strong><b>East-northeast</b></div>
        </div>
      </section>

      <section className="tonight-section" id="tonight">
        <div className="section-heading">
          <div><p className="eyebrow dark">Your next clear window</p><h2>Tonight, made simple.</h2></div>
          <p>No dense chart. Just the few conditions that decide whether it is worth pulling on a coat.</p>
        </div>
        <div className="forecast-grid">
          <article className="forecast-primary">
            <div className="forecast-topline"><span>31 JUL · OXFORDSHIRE</span><span className="status-dot">GOOD</span></div>
            <div className="visibility-ring"><div><strong>89</strong><span>visibility</span></div></div>
            <div className="forecast-copy"><p>Best window</p><h3>22:14 — 23:07</h3><span>High cloud clears shortly after twilight. Give your eyes time.</span></div>
          </article>
          <article className="forecast-detail">
            <p className="card-kicker">A quiet forecast</p>
            <div className="condition-row"><span>Cloud</span><div className="condition-line"><i style={{ width: "18%" }} /></div><b>18%</b></div>
            <div className="condition-row"><span>Humidity</span><div className="condition-line"><i style={{ width: "44%" }} /></div><b>44%</b></div>
            <div className="condition-row"><span>Moonlight</span><div className="condition-line"><i style={{ width: "11%" }} /></div><b>11%</b></div>
            <blockquote>“The first five minutes show the sky. The next fifteen show what was there all along.”</blockquote>
          </article>
        </div>
      </section>

      <section className="mode-section" id="field-notes">
        <div className="mode-copy">
          <p className="eyebrow">Choose your way of seeing</p>
          <h2>Start with what you have.</h2>
          <p>The Pleiades reward patience before equipment. Pick a mode and keep the whole cluster in view.</p>
          <div className="mode-tabs" role="tablist" aria-label="Observing mode">
            {(Object.keys(observingModes) as Mode[]).map((key) => (
              <button key={key} type="button" role="tab" aria-selected={mode === key} className={mode === key ? "active" : ""} onClick={() => setMode(key)}>
                {observingModes[key].label}
              </button>
            ))}
          </div>
        </div>
        <div className="mode-reading" role="tabpanel">
          <div className="mode-visual" aria-hidden="true">
            {Array.from({ length: mode === "naked" ? 7 : mode === "binoculars" ? 18 : 12 }).map((_, index) => (
              <i
                key={index}
                style={{
                  left: `${(index * 37 + 12) % 86}%`,
                  top: `${(index * 53 + 9) % 78}%`,
                  width: `${3 + (index % 4)}px`,
                  height: `${3 + (index % 4)}px`,
                }}
              />
            ))}
          </div>
          <div className="mode-result"><span>Expected reading</span><strong>{observingModes[mode].reading}</strong><p>{observingModes[mode].detail}</p></div>
        </div>
      </section>

      <section className="ritual-section">
        <div className="section-heading compact"><div><p className="eyebrow dark">A twenty-minute ritual</p><h2>Make room for the dark.</h2></div></div>
        <ol className="ritual-list">
          <li><span>00</span><div><h3>Step outside</h3><p>Leave bright screens behind. Face east-northeast and find a comfortable, still place.</p></div></li>
          <li><span>05</span><div><h3>Find the anchor</h3><p>Use bright Aldebaran as a signpost, then travel upward to the compact blue-white cluster.</p></div></li>
          <li><span>20</span><div><h3>Look beside it</h3><p>Use averted vision. More of the cluster appears when you soften your focus and stop chasing detail.</p></div></li>
        </ol>
      </section>

      <section className="journal-section" id="journal">
        <div><p className="eyebrow">The field journal · No. 07</p><h2>A small note<br />when the sky is clear.</h2></div>
        <form onSubmit={submitJournal}>
          {joined ? (
            <p className="success-message" role="status">You&apos;re on the list. The next clear window will find you.</p>
          ) : (
            <>
              <label htmlFor="journal-email">Email address</label>
              <div className="input-row"><input id="journal-email" type="email" placeholder="you@example.com" required /><button type="submit" aria-label="Join the field journal">→</button></div>
              <p>One thoughtful note a month. No noise.</p>
            </>
          )}
        </form>
      </section>

      <footer>
        <a className="wordmark footer-mark" href="#top"><span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span>PLEIADES</a>
        <p>A project about noticing what is already there.</p>
        <span>Built as an AtlasMind demonstration project.</span>
      </footer>
    </main>
  );
}
