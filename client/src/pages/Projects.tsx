/**
 * Projects page: a visual, GitHub-backed showcase for Mohamed’s verified development
 * and data-analysis projects, with clear category filtering and project destinations.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { ArrowUpRight, BookOpen, CalendarDays, CarFront, Database, ExternalLink, Github, Layers3, LibraryBig, Play, ShieldCheck, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import bagSenseSummaryImage from "@/images/bagsense-ai-summary.png";
import ebookImage from "@/images/ebook-library-management-system.png";
import driveXImage from "@/images/drivex-premium-rental.png";
import mediCleanImage from "@/images/mediclean-hospital-data-cleaning.png";
import nexEventImage from "@/images/nexevent-ems.png";

const BAGSENSE_SUMMARY_IMAGE = bagSenseSummaryImage;
const EBOOK_IMAGE = ebookImage;
const DRIVEX_IMAGE = driveXImage;
const MEDICLEAN_IMAGE = mediCleanImage;
const NEXEVENT_IMAGE = nexEventImage;

type ProjectCategory = "All" | "Development" | "Data";

type Project = {
  category: Exclude<ProjectCategory, "All">;
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  badges: string[];
  href: string;
  detailHref?: string;
  visual: "bagsense" | "ebook" | "drivex" | "nexevent" | "hospital";
  featured?: boolean;
};

const projects: Project[] = [
  {
    category: "Development",
    number: "01",
    eyebrow: "Featured AI valuation system",
    title: "BagSense AI Predictive Valuation Suite",
    summary: "A three-tier bag-price estimation system that connects a PHP dashboard, Flask API, Random Forest model, and MySQL prediction history.",
    badges: ["PHP", "Flask", "Random Forest", "MySQL", "Chart.js"],
    href: "https://github.com/Mohamed28Dahir/BagSense-AI-Predictive-Valuation-Suite",
    detailHref: "/projects/bagsense-ai",
    visual: "bagsense",
    featured: true,
  },
  {
    category: "Development",
    number: "02",
    eyebrow: "Featured full-stack mobile app",
    title: "E-Book Library Management System",
    summary: "A Flutter and Node.js digital-library app for discovering and reading books, with secure roles, saved reading history, and dedicated library management tools.",
    badges: ["Flutter", "Node.js", "MongoDB", "JWT", "GetX"],
    href: "https://github.com/Mohamed28Dahir/E-Book-App",
    detailHref: "/projects/ebook-app",
    visual: "ebook",
    featured: true,
  },
  {
    category: "Development",
    number: "03",
    eyebrow: "Featured full-stack rental app",
    title: "DriveX Premium Rental",
    summary: "A React and PHP vehicle-rental marketplace with identity verification, fleet filtering, a three-step checkout, rental history, and admin fleet control.",
    badges: ["React 18", "PHP", "MySQL", "REST API", "LocalStorage"],
    href: "https://github.com/Mohamed28Dahir/DriveX-Premium-Rental",
    detailHref: "/projects/drivex-premium-rental",
    visual: "drivex",
    featured: true,
  },
  {
    category: "Development",
    number: "04",
    eyebrow: "Featured event-management system",
    title: "NexEvent EMS",
    summary: "A multi-role event platform that supports event creation, attendee registration, approval workflows, status tracking, and administrator oversight.",
    badges: ["PHP 8", "MySQL", "Bootstrap 5", "Chart.js", "Composer"],
    href: "https://github.com/Mohamed28Dahir/NexEvent-EMS",
    detailHref: "/projects/nexevent-ems",
    visual: "nexevent",
    featured: true,
  },
  {
    category: "Data",
    number: "05",
    eyebrow: "Data cleaning project",
    title: "MediClean Hospital Data Cleaning",
    summary: "A MySQL project that cleans and analyzes a deliberately messy hospital admissions dataset with 15,000 records across 39 columns.",
    badges: ["MySQL", "15,000 records", "39 columns", "Data cleaning"],
    href: "https://github.com/mohameddahir57/mediclean-hospital-data-cleaning",
    detailHref: "/projects/mediclean-hospital-data-cleaning",
    visual: "hospital",
    featured: true,
  },
];

const filters: ProjectCategory[] = ["All", "Development", "Data"];

function ProjectVisual({ visual, number }: { visual: Project["visual"]; number: string }) {
  if (visual === "bagsense") {
    return <div className="case-visual case-visual--bagsense"><span className="case-visual__number">{number}</span><img src={BAGSENSE_SUMMARY_IMAGE} alt="Illustration of BagSense AI estimating a bag price from bag features." /></div>;
  }
  if (visual === "ebook") return <div className="case-visual case-visual--ebook"><span className="case-visual__number">{number}</span><img src={EBOOK_IMAGE} alt="E-Book Library Management System project visual." /></div>;
  if (visual === "drivex") return <div className="case-visual case-visual--drivex"><span className="case-visual__number">{number}</span><img src={DRIVEX_IMAGE} alt="DriveX Premium Rental project visual." /></div>;
  if (visual === "nexevent") return <div className="case-visual case-visual--nexevent"><span className="case-visual__number">{number}</span><img src={NEXEVENT_IMAGE} alt="NexEvent EMS project visual." /></div>;
  if (visual === "hospital") {
    return <div className="case-visual case-visual--hospital"><span className="case-visual__number">{number}</span><img src={MEDICLEAN_IMAGE} alt="MediClean hospital admissions data flowing from inconsistent raw data into clean validated records." /></div>;
  }
  return null;
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const visibleProjects = useMemo(() => projects.filter((project) => activeFilter === "All" || project.category === activeFilter), [activeFilter]);

  return (
    <PortfolioLayout>
      <main className="page-stage projects-page projects-page--mohamed">
        <section className="project-hub-hero" aria-labelledby="projects-title">
          <div className="project-hub-hero__top"><p className="hero-eyebrow"><Sparkles size={14} /> Selected projects</p><span><Layers3 size={14} /> GitHub-backed work</span></div>
          <h1 id="projects-title">Ideas made<br /><em>visible.</em></h1>
          <p>Explore the development and data-analysis projects I am building, learning from, and sharing through my two GitHub project spaces.</p>
          <div className="project-hub-hero__metrics"><div><b>02</b><span>project tracks</span></div><div><b>05</b><span>featured repositories</span></div><div><b>01</b><span>portfolio direction</span></div></div>
        </section>

        <section className="project-track-switch" aria-labelledby="track-title">
          <div><p className="section-kicker">Choose a track</p><h2 id="track-title">Work organised by<br /><em>what I build.</em></h2></div>
          <div className="project-tabs" role="tablist" aria-label="Project category filters">{filters.map((filter) => <button key={filter} type="button" role="tab" aria-selected={activeFilter === filter} className={activeFilter === filter ? "project-tab project-tab--active" : "project-tab"} onClick={() => setActiveFilter(filter)}>{filter === "All" ? "All projects" : filter === "Development" ? "Development" : "Data & Analytics"}</button>)}</div>
        </section>

        <section className="projects-showcase" aria-live="polite">{visibleProjects.map((project) => <article className={project.featured ? "showcase-card showcase-card--featured" : "showcase-card"} key={project.title}><ProjectVisual visual={project.visual} number={project.number} /><div className="showcase-card__content"><div className="showcase-card__meta"><span>{project.eyebrow}</span><b>{project.category === "Development" ? "Development" : "Data & Analytics"}</b></div><h2>{project.title}</h2><p>{project.summary}</p><div className="showcase-card__badges">{project.badges.map((badge) => <span key={badge}>{badge}</span>)}</div>{project.detailHref ? <Link className="showcase-card__detail-link" href={project.detailHref}>View project details <ArrowUpRight size={16} /></Link> : <a href={project.href} target="_blank" rel="noreferrer">View related GitHub work <ArrowUpRight size={16} /></a>}</div></article>)}</section>

        <section className="project-spaces" aria-labelledby="spaces-title">
          <div className="project-spaces__intro"><p className="section-kicker">My GitHub spaces</p><h2 id="spaces-title">Follow the work<br />as it <em>grows.</em></h2><p>Each account has a different purpose, so it is easy to explore the kind of work that matters to you.</p></div>
          <a className="github-space github-space--development" href="https://github.com/Mohamed28Dahir" target="_blank" rel="noreferrer"><div><Github size={21} /><span>01 · Development</span></div><h3>Web, mobile &amp;<br />software projects.</h3><p>Explore applications, interfaces, and Full Stack development work.</p><b>Open development GitHub <ExternalLink size={15} /></b></a>
          <a className="github-space github-space--data" href="https://github.com/mohameddahir57" target="_blank" rel="noreferrer"><div><Github size={21} /><span>02 · Data &amp; analytics</span></div><h3>Data analysis<br />and learning work.</h3><p>Explore cleaning, analysis, reporting, and data-learning repositories.</p><b>Open data GitHub <ExternalLink size={15} /></b></a>
        </section>

        <section className="project-closer"><Play size={16} /><p>Every public repository is part of an active learning process—built to practise, understand, and improve through real work.</p></section>
      </main>
    </PortfolioLayout>
  );
}
