import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["Process", "#process"],
    ["Services", "#services"],
    ["Work", "#projects"],
    ["Feedback", "#feedback"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <a className="logo" href="#home">studio<span>peach.</span></a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "Close" : "Menu"}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
