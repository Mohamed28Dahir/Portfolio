/**
 * MediClean case study: repository-grounded MySQL cleaning workflow for hospital admissions data.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { ArrowLeft, ArrowUpRight, BadgeCheck, BarChart3, Database, FileCheck2, Github, ScanSearch, Sparkles, TableProperties, Workflow } from "lucide-react";
import { Link } from "wouter";
import medicleanImage from "@/images/mediclean-hospital-data-cleaning.png";

const MEDICLEAN_IMAGE = medicleanImage;
const REPOSITORY_URL = "https://github.com/mohameddahir57/mediclean-hospital-data-cleaning";

const capabilities = [
  { icon: TableProperties, title: "Raw-data staging", text: "Starts with a working copy of a deliberately messy hospital admissions dataset containing 15,000 records across 39 columns." },
  { icon: ScanSearch, title: "Cleaning transformations", text: "Standardizes text, categories, cities, dates, numeric values, missing fields, and invalid records through documented SQL steps." },
  { icon: FileCheck2, title: "Quality validation", text: "Removes duplicates, resolves logically impossible values, and converts raw text fields into correct dates, numbers, and decimals." },
  { icon: BarChart3, title: "Analysis readiness", text: "Prepares a clean table for patient trends, diagnosis frequency, length-of-stay, cost patterns, and outcome queries." },
];

const technologies = [
  { group: "Data workspace", values: ["MySQL", "MySQL Workbench", "Excel", "CSV import"] },
  { group: "Cleaning process", values: ["String standardization", "Duplicate removal", "Missing-value handling", "Date correction"] },
  { group: "Quality & analysis", values: ["Data type conversion", "Logical validation", "SQL queries", "Analysis-ready tables"] },
];

const steps = [
  { number: "01", title: "Raw admissions data", text: "Inconsistent text, mixed dates, typos, duplicate rows, blanks, and invalid values arrive in the source dataset." },
  { number: "02", title: "SQL cleaning workflow", text: "MySQL transformations standardize categories, repair formats, convert values, handle missing fields, and verify logic." },
  { number: "03", title: "Validated analysis table", text: "A clean, typed hospital admissions table is ready for reliable analysis of patient, cost, and outcome patterns." },
];

export default function MediCleanDetail() {
  return (
    <PortfolioLayout>
      <main className="page-stage mediclean-page">
        <section className="mediclean-hero" style={{ backgroundImage: `url(${MEDICLEAN_IMAGE})` }} aria-labelledby="mediclean-title">
          <div className="mediclean-hero__eyebrow"><Link href="/projects"><ArrowLeft size={14} /> All projects</Link><span><Sparkles size={14} /> Featured case study</span></div>
          <div className="mediclean-hero__content"><p className="section-kicker">MySQL data cleaning &amp; analysis</p><h1 id="mediclean-title">MediClean Hospital<br /><em>Data Cleaning &amp; Analysis.</em></h1><p>A structured MySQL project that transforms inconsistent hospital admissions data into a clean, typed, validated, analysis-ready table.</p><div className="mediclean-hero__actions"><a href={REPOSITORY_URL} target="_blank" rel="noreferrer"><Github size={16} /> Open GitHub repository</a><a className="mediclean-hero__quiet-action" href="#mediclean-workflow">View project details <ArrowUpRight size={16} /></a></div></div>
          <div className="mediclean-hero__signals"><span>15,000 records</span><i /><span>39 columns</span><i /><span>MySQL workflow</span><i /><span>Analysis-ready data</span></div>
        </section>

        <section className="mediclean-intro" aria-labelledby="mediclean-overview-title"><div className="mediclean-side-label"><span>01</span><i /><span>Project overview</span></div><div><p className="section-kicker">The challenge</p><h2 id="mediclean-overview-title">Make unreliable records<br /><em>ready for analysis.</em></h2><div className="mediclean-intro__copy"><p>MediClean is built around a synthetic hospital admissions dataset that intentionally includes the kinds of imperfections that make real data difficult to analyze directly: inconsistent formatting, mixed date formats, missing values, duplicates, typos, and invalid entries.</p><p>The project documents a full SQL-led cleaning process rather than starting from an already-clean file. This creates a reliable analysis foundation for studying patient trends, diagnosis frequency, average length of stay, cost patterns, and outcomes.</p></div></div></section>

        <section className="mediclean-workflow" id="mediclean-workflow" aria-labelledby="mediclean-workflow-title"><div className="mediclean-workflow__heading"><div><p className="section-kicker">Cleaning workflow</p><h2 id="mediclean-workflow-title">From messy admissions<br /><em>to trusted records.</em></h2></div><p>This case-study flow is based on the public MediClean repository and its step-by-step MySQL cleaning script.</p></div><div className="mediclean-workflow__map">{steps.map((step, index) => <article key={step.number}><span>{step.number}</span><Database size={27} /><h3>{step.title}</h3><p>{step.text}</p>{index < steps.length - 1 && <i className="mediclean-flow-link"><Workflow size={19} /></i>}</article>)}</div></section>

        <section className="mediclean-capabilities" aria-labelledby="mediclean-capabilities-title"><div className="mediclean-capabilities__heading"><p className="section-kicker">Core capabilities</p><h2 id="mediclean-capabilities-title">A complete cleaning<br /><em>process in SQL.</em></h2></div><div className="mediclean-capability-grid">{capabilities.map((item, index) => { const Icon = item.icon; return <article key={item.title}><span>0{index + 1}</span><Icon size={23} /><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div></section>

        <section className="mediclean-stack" aria-labelledby="mediclean-stack-title"><div className="mediclean-stack__heading"><p className="section-kicker">Technologies used</p><h2 id="mediclean-stack-title">The tools behind<br /><em>cleaner data.</em></h2></div><div className="mediclean-stack__list">{technologies.map((technology, index) => <article key={technology.group}><span>0{index + 1}</span><div><h3>{technology.group}</h3><p>{technology.values.join(" · ")}</p></div></article>)}</div></section>

        <section className="mediclean-repository"><div><Github size={23} /><p className="section-kicker">Explore the code</p><h2>See the raw dataset,<br />SQL workflow, and analysis path.</h2><p>The public repository includes the raw hospital admissions CSV, the full MySQL cleaning script, and the project documentation.</p></div><a href={REPOSITORY_URL} target="_blank" rel="noreferrer">Open MediClean on GitHub <ArrowUpRight size={17} /></a></section>
      </main>
    </PortfolioLayout>
  );
}
