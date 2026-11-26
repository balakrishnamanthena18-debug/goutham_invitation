"use client";

const PETALS = [
  { left: "8%", delay: "0s", dur: "11s", size: 10 },
  { left: "22%", delay: "1.4s", dur: "13s", size: 8 },
  { left: "41%", delay: "0.6s", dur: "12s", size: 12 },
  { left: "58%", delay: "2.1s", dur: "14s", size: 9 },
  { left: "73%", delay: "0.9s", dur: "11.5s", size: 11 },
  { left: "88%", delay: "1.8s", dur: "13.5s", size: 8 },
];

export function RoyalPetals() {
  return (
    <div className="royal-petals" aria-hidden>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="royal-petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.dur,
            width: p.size,
            height: p.size * 1.35,
          }}
        />
      ))}
    </div>
  );
}
