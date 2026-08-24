/**
 * Reference-inspired Contact page: direct, trustworthy outreach routes through phone, WhatsApp, and a profile overview.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { ArrowRight, Download, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";

function downloadProfileOverview() {
  const content = `Mohamed Dahir Osman\nFull Stack Developer & Data Analyst\n\nOpen to internships, entry-level roles, project collaboration, and mentorship.\n\nMogadishu, Banaadir, Somalia\nEmail: mohameddahirosman57@gmail.com\nWhatsApp: +252 613040142\nDevelopment Projects: https://github.com/Mohamed28Dahir\nData & Analytics Projects: https://github.com/mohameddahir57\n`;
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "mohamed-dahir-osman-contact-overview.txt";
  link.click();
  URL.revokeObjectURL(url);
}

export default function Contact() {
  return (
    <PortfolioLayout>
      <main className="page-stage contact-page">
        <section className="contact-hero" aria-labelledby="contact-title"><p className="hero-eyebrow"><Sparkles size={14} /> Open to opportunities</p><h1 id="contact-title">Let’s build<br /><em>something useful.</em></h1><p>I am available for internships, entry-level roles, project collaboration, and mentorship opportunities in data-driven teams.</p><div className="contact-hero__actions"><a href="https://wa.me/252613040142" target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp Mohamed</a><a href="mailto:mohameddahirosman57@gmail.com"><Mail size={16} /> Email Mohamed</a></div></section>
        <section className="contact-options"><article><Mail size={23} /><p className="section-kicker">Email</p><h2>mohameddahirosman57@gmail.com</h2><a href="mailto:mohameddahirosman57@gmail.com">Send email <ArrowRight size={15} /></a></article><article><MessageCircle size={23} /><p className="section-kicker">WhatsApp</p><h2>+252 613040142</h2><a href="https://wa.me/252613040142" target="_blank" rel="noreferrer">Start conversation <ArrowRight size={15} /></a></article><article><MapPin size={23} /><p className="section-kicker">Location</p><h2>Mogadishu,<br />Banaadir, Somalia</h2><span>Open to on-site, hybrid, and remote roles.</span></article></section>
        <section className="contact-download"><div><p className="section-kicker">Profile overview</p><h2>Make the profile<br />easy to share.</h2><p>Download a concise summary of Mohamed’s direction, professional focus, location, and direct contact route.</p></div><button type="button" onClick={downloadProfileOverview}><Download size={17} /> Download overview</button></section>
      </main>
    </PortfolioLayout>
  );
}
