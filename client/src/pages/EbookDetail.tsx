/**
 * E-Book App case study: a repository-grounded full-stack mobile-library detail page.
 * Excludes all collaborator and credit material by portfolio-owner request.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { ArrowLeft, ArrowUpRight, BookOpen, ChartNoAxesCombined, Github, KeyRound, LibraryBig, ShieldCheck, Smartphone, Sparkles, UploadCloud, UserRoundCheck, Workflow } from "lucide-react";
import { Link } from "wouter";
import ebookImage from "@/images/ebook-library-management-system.png";

const REPOSITORY_URL = "https://github.com/Mohamed28Dahir/E-Book-App";

const capabilities = [
  { icon: BookOpen, title: "Reader journey", text: "Readers can discover books by category, add favorites, revisit reading history, and open PDF content inside the application." },
  { icon: KeyRound, title: "Secure access", text: "JWT-based authentication and encrypted token storage help protect sessions and distinguish user access from administration access." },
  { icon: LibraryBig, title: "Library operations", text: "Administrators can manage book records, upload PDFs and cover images, and supervise the digital library from dedicated views." },
  { icon: ChartNoAxesCombined, title: "Library insight", text: "The administration experience includes a statistics-focused dashboard for monitoring books, users, and reading activity." },
];

const technologies = [
  { group: "Mobile experience", values: ["Flutter", "GetX", "Dio", "Flutter PDFView", "Flutter Secure Storage"] },
  { group: "API & security", values: ["Node.js", "Express.js", "JSON Web Token", "Bcrypt.js", "Multer"] },
  { group: "Library data", values: ["MongoDB Atlas", "Mongoose", "Book records", "User records"] },
];

export default function EbookDetail() {
  return (
    <PortfolioLayout>
      <main className="page-stage ebook-page">
        <section className="ebook-hero" aria-labelledby="ebook-title">
          <div className="ebook-hero__eyebrow"><Link href="/projects"><ArrowLeft size={14} /> All projects</Link><span><Sparkles size={14} /> Featured case study</span></div>
          <div className="ebook-hero__grid"><div className="ebook-hero__copy"><p className="section-kicker">Full-stack mobile library</p><h1 id="ebook-title">E-Book Library<br /><em>Management System.</em></h1><p>A mobile digital-library application that brings book discovery, secure reading, favorites, history, and administration tools into one connected system.</p><div className="ebook-hero__actions"><a href={REPOSITORY_URL} target="_blank" rel="noreferrer"><Github size={16} /> Open GitHub repository</a><a className="ebook-hero__quiet-action" href="#ebook-overview">View project details <ArrowUpRight size={16} /></a></div></div><div className="ebook-hero__visual"><img src={ebookImage} alt="E-Book Library Management System project visual." style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "1.5rem" }} /></div></div>
          <div className="ebook-hero__signals"><span>Flutter + GetX</span><i /><span>Node / Express API</span><i /><span>JWT roles</span><i /><span>MongoDB library</span></div>
        </section>

        <section className="ebook-intro" id="ebook-overview" aria-labelledby="ebook-overview-title"><div className="ebook-side-label"><span>01</span><i /><span>Project overview</span></div><div><p className="section-kicker">The product</p><h2 id="ebook-overview-title">A reading space for users,<br /><em>with control for libraries.</em></h2><div className="ebook-intro__copy"><p>The E-Book Library Management System is designed as a connected digital-library experience. Readers can explore categories, select a book, read PDF content, and keep track of favorites and reading history in one mobile interface.</p><p>Behind the reading experience, the application connects to a Node.js and Express API backed by MongoDB. Role-aware administration tools support book uploads, library organization, user management, and statistics without mixing those responsibilities into the reader journey.</p></div></div></section>

        <section className="ebook-workflow" aria-labelledby="ebook-workflow-title"><div className="ebook-workflow__heading"><div><p className="section-kicker">System workflow</p><h2 id="ebook-workflow-title">From mobile reader to<br /><em>managed digital library.</em></h2></div><p>This visual summarises the documented three-tier structure: a Flutter application, a secure Node.js API, and MongoDB records for users and books.</p></div><div className="ebook-workflow__map"><article><span>01</span><Smartphone size={28} /><h3>Flutter mobile app</h3><p>GetX views, book discovery, favorites, history, and the PDF reading interface.</p></article><i className="ebook-flow-link"><Workflow size={19} /></i><article><span>02</span><ShieldCheck size={28} /><h3>Secure REST API</h3><p>Express routes, JWT validation, role middleware, and book or user controllers.</p></article><i className="ebook-flow-link"><Workflow size={19} /></i><article><span>03</span><LibraryBig size={28} /><h3>MongoDB library</h3><p>Flexible book and user collections with persisted records, uploads, and user activity.</p></article></div></section>

        <section className="ebook-capabilities" aria-labelledby="ebook-capabilities-title"><div className="ebook-capabilities__heading"><p className="section-kicker">Core capabilities</p><h2 id="ebook-capabilities-title">Built for reading,<br /><em>supported by structure.</em></h2></div><div className="ebook-capability-grid">{capabilities.map((item, index) => { const Icon = item.icon; return <article key={item.title}><span>0{index + 1}</span><Icon size={23} /><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div></section>

        <section className="ebook-stack" aria-labelledby="ebook-stack-title"><div className="ebook-stack__heading"><p className="section-kicker">Technologies used</p><h2 id="ebook-stack-title">The tools behind<br /><em>the library.</em></h2></div><div className="ebook-stack__list">{technologies.map((technology, index) => <article key={technology.group}><span>0{index + 1}</span><div><h3>{technology.group}</h3><p>{technology.values.join(" · ")}</p></div></article>)}</div></section>

        <section className="ebook-repository"><div><Github size={23} /><p className="section-kicker">Explore the code</p><h2>See the mobile app,<br />API, and library logic.</h2><p>The public repository contains the Flutter app, Node.js backend, API structure, application modules, and project documentation.</p></div><a href={REPOSITORY_URL} target="_blank" rel="noreferrer">Open E-Book App on GitHub <ArrowUpRight size={17} /></a></section>
      </main>
    </PortfolioLayout>
  );
}
