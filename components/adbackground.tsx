import type { CSSProperties } from "react";

const ads = [
  { icon: "☕", title: "Garma Garam Chai", line: "Har ghoont mein taazgi", price: "Sirf ₹10", from: "#174d36", to: "#0b2418" },
  { icon: "🍪", title: "Chai + Biscuit", line: "Sabse pyaari jodi", price: "Combo ₹15", from: "#5a3418", to: "#24130a" },
  { icon: "🫖", title: "Kadak Masala Chai", line: "Adrak, elaichi aur ek chuski", price: "Naya ⭐", from: "#7a4a12", to: "#2b1a06" },
  { icon: "🎁", title: "Aaj ka Offer", line: "2 chai ke saath 1 biscuit free", price: "Sirf aaj", from: "#8a2d2d", to: "#2a0d0d" }
];

const icons = ["🍃", "🍪", "☕", "🍃", "🍪", "🫖"];
const floaters = Array.from({ length: 14 }, (_, i) => ({
  icon: icons[i % icons.length],
  left: (i * 7 + 5) % 95,
  delay: (i * 1.7) % 12,
  duration: 14 + (i % 5) * 3,
  size: 18 + (i % 4) * 8
}));

const ticker = "☕ Garma garam chai  •  🍪 Fresh biscuit  •  🎁 2 chai pe 1 biscuit free  •  🫖 Kadak masala chai  •  ";

export default function AdBackground() {
  return (
    <div className="ad-bg" aria-hidden="true">
      {ads.map((ad, i) => (
        <div
          className="ad-slide"
          key={ad.title}
          style={{ "--from": ad.from, "--to": ad.to, animationDelay: `${i * 6}s` } as CSSProperties}
        >
          <div className="ad-emoji">{ad.icon}</div>
          <div className="ad-text">
            <div className="ad-badge">{ad.price}</div>
            <div className="ad-title">{ad.title}</div>
            <div className="ad-line">{ad.line}</div>
          </div>
        </div>
      ))}

      <div className="ad-steam"><span /><span /><span /></div>

      {floaters.map((f, i) => (
        <span
          className="ad-float"
          key={i}
          style={{ left: `${f.left}%`, fontSize: f.size, animationDelay: `${f.delay}s`, animationDuration: `${f.duration}s` }}
        >
          {f.icon}
        </span>
      ))}

      <div className="ad-ticker"><div className="ad-ticker-track">{ticker}{ticker}</div></div>
    </div>
  );
}