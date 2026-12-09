"use client";
import Image from "next/image";
import { useState } from "react";

const TABS = [
  {
    key: "Ashtanga Vinyasa",
    title: "Breath-linked movement",
    text: "A disciplined, transformative practice that builds strength, flexibility and mental clarity through a fixed sequence of postures.",
    points: ["Ujjayi breath", "Drishti — the gaze", "Bandhas — inner locks"],
    img: "/img/b2-scaled.webp",
    pos: "50% 60%",
  },
  {
    key: "Mysore Style",
    title: "Your pace, our guidance",
    text: "The traditional way to learn. Each student moves through the sequence at their own pace while the teacher gives one-on-one guidance.",
    points: ["Individual practice", "Hands-on assists", "Beginners welcome"],
    img: "/img/26.webp",
    pos: "50% 45%",
  },
];

export default function AshtangaTabs() {
  const [i, setI] = useState(0);
  const tab = TABS[i];
  return (
    <div className="ash">
      <div className="ash-media" data-curtain>
        {TABS.map((t, k) => (
          <Image key={t.key} src={t.img} alt={t.key} fill sizes="100vw"
            className={k === i ? "show" : ""} style={{ objectPosition: t.pos }} />
        ))}
      </div>
      <div className="ash-copy">
        <h2 className="h2" data-reveal>What is Ashtanga?</h2>
        <div className="tabs" role="tablist" data-reveal>
          {TABS.map((t, k) => (
            <button key={t.key} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>
              {t.key}
            </button>
          ))}
        </div>
        <div className="ash-panel" key={tab.key} role="tabpanel">
          <h3 className="h3">{tab.title}</h3>
          <p className="lead">{tab.text}</p>
          <ul className="ticks">
            {tab.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <a href="#contact" className="btn btn-blue" data-reveal>Join a Mysore class</a>
      </div>
    </div>
  );
}
