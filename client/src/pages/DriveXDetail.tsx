/**
 * DriveX case study: a repository-grounded premium vehicle-rental marketplace detail page.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { ArrowLeft, ArrowUpRight, BadgeCheck, CarFront, ChartNoAxesCombined, CreditCard, FileCheck2, Github, KeyRound, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { Link } from "wouter";
import driveXImage from "@/images/drivex-premium-rental.png";

const REPOSITORY_URL = "https://github.com/Mohamed28Dahir/DriveX-Premium-Rental";

const capabilities = [
  { icon: ShieldCheck, title: "Identity verification", text: "A dedicated identity guard blocks booking until an account is verified with the required driver and identity documents." },
  { icon: CarFront, title: "Dynamic fleet search", text: "Clients can explore featured vehicles, inspect details, and filter the fleet by category and price range without page reloads." },
  { icon: CreditCard, title: "Three-step checkout", text: "The booking flow confirms the vehicle, accepts payment information or local payment options, and finalizes the rental record." },
  { icon: ChartNoAxesCombined, title: "Fleet administration", text: "Administration tools provide fleet and user oversight, real-time availability updates, and role-aware portal access." },
];

const technologies = [
  { group: "Customer experience", values: ["React 18", "Vite", "Vanilla CSS", "useState", "useEffect", "LocalStorage"] },
  { group: "Rental API", values: ["PHP 8.x", "REST endpoints", "JSON requests", "Car and user services"] },
  { group: "Rental data", values: ["MySQL", "Normalized schema", "Vehicles", "Bookings", "Verification data"] },
];

const journey = [
  { number: "01", title: "Explore fleet", text: "Browse curated vehicles, view specifications, and filter for the right rental." },
  { number: "02", title: "Verify identity", text: "Complete the account and document verification gate before booking." },
  { number: "03", title: "Complete booking", text: "Move through checkout and save the confirmed rental into persistent history." },
];

export default function DriveXDetail() {
  return (
    <PortfolioLayout>
      <main className="page-stage drivex-page">
        <section className="drivex-hero" aria-labelledby="drivex-title">
          <div className="drivex-hero__eyebrow"><Link href="/projects"><ArrowLeft size={14} /> All projects</Link><span><Sparkles size={14} /> Featured case study</span></div>
          <div className="drivex-hero__grid"><div className="drivex-hero__copy"><p className="section-kicker">Premium car rental ecosystem</p><h1 id="drivex-title">DriveX Premium<br /><em>Rental.</em></h1><p>A full-stack vehicle-rental marketplace that connects premium fleet discovery, identity verification, structured checkout, and rental management in one system.</p><div className="drivex-hero__actions"><a href={REPOSITORY_URL} target="_blank" rel="noreferrer"><Github size={16} /> Open GitHub repository</a><a className="drivex-hero__quiet-action" href="#drivex-journey">View project details <ArrowUpRight size={16} /></a></div></div><div className="drivex-hero__visual"><img src={driveXImage} alt="DriveX Premium Rental project visual." style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "1.5rem" }} /></div></div>
          <div className="drivex-hero__signals"><span>React 18 + Vite</span><i /><span>PHP REST API</span><i /><span>MySQL rentals</span><i /><span>Identity guard</span></div>
        </section>

        <section className="drivex-intro" aria-labelledby="drivex-overview-title"><div className="drivex-side-label"><span>01</span><i /><span>Project overview</span></div><div><p className="section-kicker">The marketplace</p><h2 id="drivex-overview-title">Premium discovery meets<br /><em>trusted rental flow.</em></h2><div className="drivex-intro__copy"><p>DriveX is built as a digital vehicle-rental marketplace. Clients can discover a curated fleet, view vehicle information, filter available options, and move from selection to booking through a structured experience.</p><p>The project treats trust and administration as part of the product flow. Identity verification happens before booking, while a dedicated administration layer supports fleet availability, verified drivers, user oversight, and booking-management activity.</p></div></div></section>

        <section className="drivex-journey" id="drivex-journey" aria-labelledby="drivex-journey-title"><div className="drivex-journey__heading"><div><p className="section-kicker">Rental workflow</p><h2 id="drivex-journey-title">From premium vehicle<br /><em>to rental history.</em></h2></div><p>This project flow is based on the public DriveX repository and its documented discovery, verification, checkout, and persistence journey.</p></div><div className="drivex-journey__map">{journey.map((step, index) => <article key={step.number}><span>{step.number}</span><CarFront size={27} /><h3>{step.title}</h3><p>{step.text}</p>{index < journey.length - 1 && <i className="drivex-flow-link"><Workflow size={19} /></i>}</article>)}</div></section>

        <section className="drivex-capabilities" aria-labelledby="drivex-capabilities-title"><div className="drivex-capabilities__heading"><p className="section-kicker">Core capabilities</p><h2 id="drivex-capabilities-title">Built around secure<br /><em>premium rentals.</em></h2></div><div className="drivex-capability-grid">{capabilities.map((item, index) => { const Icon = item.icon; return <article key={item.title}><span>0{index + 1}</span><Icon size={23} /><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div></section>

        <section className="drivex-stack" aria-labelledby="drivex-stack-title"><div className="drivex-stack__heading"><p className="section-kicker">Technologies used</p><h2 id="drivex-stack-title">The tools behind<br /><em>the rental engine.</em></h2></div><div className="drivex-stack__list">{technologies.map((technology, index) => <article key={technology.group}><span>0{index + 1}</span><div><h3>{technology.group}</h3><p>{technology.values.join(" · ")}</p></div></article>)}</div></section>

        <section className="drivex-repository"><div><Github size={23} /><p className="section-kicker">Explore the code</p><h2>See the fleet, booking,<br />and rental logic.</h2><p>The public repository includes the React frontend, PHP API endpoints, structured MySQL data model, rental components, and administration logic.</p></div><a href={REPOSITORY_URL} target="_blank" rel="noreferrer">Open DriveX on GitHub <ArrowUpRight size={17} /></a></section>
      </main>
    </PortfolioLayout>
  );
}
