/**
 * Shared portfolio frame: a balanced identity mark, truly centered desktop navigation,
 * compact external-contact controls, and a theme switch that supports the dark presentation.
 */
import { Github, Mail, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [githubOpen, setGithubOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Mohamed Dahir Osman home">
          <span className="brand-mark" aria-hidden="true"><span>M</span><i /></span>
          <span>Mohamed Dahir<br /><b>Osman</b></span>
        </Link>

        <nav className={mobileOpen ? "primary-nav primary-nav--open" : "primary-nav"} aria-label="Primary navigation">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={location === item.href ? "nav-link nav-link--active" : "nav-link"}>{item.label}</Link>)}
        </nav>

          <div className="header-actions">
          <div className="github-menu">
            <button className="header-icon" type="button" onClick={() => setGithubOpen(!githubOpen)} aria-label="Open Mohamed's GitHub project accounts" aria-expanded={githubOpen}><Github size={17} /></button>
            {githubOpen && <div className="github-dropdown"><a href="https://github.com/Mohamed28Dahir" target="_blank" rel="noreferrer" onClick={() => setGithubOpen(false)}><b>Development Projects</b><span>Websites, mobile apps &amp; software</span></a><a href="https://github.com/mohameddahir57" target="_blank" rel="noreferrer" onClick={() => setGithubOpen(false)}><b>Data &amp; Analytics Projects</b><span>Data analysis &amp; data-focused work</span></a></div>}
            </div>
            <a className="header-icon" href="https://wa.me/252613040142" target="_blank" rel="noreferrer" aria-label="Send Mohamed a WhatsApp message"><MessageCircle size={17} /></a>
            <button className="header-icon theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"} title={theme === "light" ? "Dark mode" : "Light mode"}>{theme === "light" ? <Moon size={16} /> : <Sun size={16} />}</button>
            <button className="mobile-menu-toggle" type="button" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-brand"><span className="brand-mark" aria-hidden="true"><span>M</span><i /></span><span>Mohamed Dahir Osman</span></div>
        <p>Full Stack Developer &amp; Data Analyst · Mogadishu, Somalia</p>
        <div className="footer-actions"><a href="https://wa.me/252613040142" target="_blank" rel="noreferrer" aria-label="Message Mohamed on WhatsApp"><MessageCircle size={15} /></a><a href="mailto:mohameddahirosman57@gmail.com" aria-label="Email Mohamed"><Mail size={15} /></a><button type="button" aria-label="Open GitHub project accounts" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><Github size={15} /></button></div>
      </footer>
    </div>
  );
}
