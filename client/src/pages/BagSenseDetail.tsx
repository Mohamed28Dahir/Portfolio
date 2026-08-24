/**
 * BagSense AI case study: a repository-grounded detail page covering the valuation system,
 * verified workflow, features, technology stack, and GitHub destination.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { ArrowLeft, ArrowUpRight, BarChart3, BrainCircuit, Database, FilePenLine, Github, Layers3, LockKeyhole, Sparkles, Workflow } from "lucide-react";
import { Link } from "wouter";
import workflowImage from "@/images/bagsense-ai-workflow.png";
import summaryImage from "@/images/bagsense-ai-summary.png";

const WORKFLOW_IMAGE = workflowImage;
const SUMMARY_IMAGE = summaryImage;
const REPOSITORY_URL = "https://github.com/Mohamed28Dahir/BagSense-AI-Predictive-Valuation-Suite";

const capabilities = [
  { icon: BrainCircuit, title: "Intelligent valuation", text: "Uses a Random Forest Regressor to estimate student-bag prices from relevant bag characteristics." },
  { icon: BarChart3, title: "Pricing-trend visuals", text: "Provides a management dashboard with Chart.js visualizations for reviewing pricing trends." },
  { icon: FilePenLine, title: "Prediction history", text: "Supports adding, editing, tracking, and reviewing historical predictions in an album-style view." },
  { icon: LockKeyhole, title: "Managed access", text: "Includes session-based admin authentication and centralized database configuration." },
];

const technologies = [
  { group: "Web interface", values: ["PHP", "Bootstrap 5", "JavaScript", "HTML/CSS"] },
  { group: "API & machine learning", values: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy", "Joblib"] },
  { group: "Data & visuals", values: ["MySQL / MariaDB", "Chart.js", "Mermaid.js"] },
];

export default function BagSenseDetail() {
  return (
    <PortfolioLayout>
      <main className="page-stage bagsense-page">
        <section className="bagsense-hero bagsense-hero--image" style={{ backgroundImage: `url(${SUMMARY_IMAGE})` }} aria-labelledby="bagsense-title">
          <div className="bagsense-hero__eyebrow"><Link href="/projects"><ArrowLeft size={14} /> All projects</Link><span><Sparkles size={14} /> Featured case study</span></div>
          <div className="bagsense-hero__grid"><div><p className="section-kicker">Predictive valuation suite</p><h1 id="bagsense-title">BagSense AI<br /><em>Predictive Valuation Suite.</em></h1><p>An intelligent bag-price estimation system that turns bag features into a data-driven estimated value, connecting a web dashboard, machine-learning model, and stored prediction history.</p><div className="bagsense-hero__actions"><a href={REPOSITORY_URL} target="_blank" rel="noreferrer"><Github size={16} /> Open GitHub repository</a><a className="bagsense-hero__quiet-action" href="#workflow">View project details <ArrowUpRight size={16} /></a></div></div></div>
          <div className="bagsense-hero__signals"><span>PHP + Bootstrap 5</span><i /><span>Flask API</span><i /><span>Random Forest</span><i /><span>MySQL history</span></div>
        </section>

        <section className="bagsense-intro" aria-labelledby="challenge-title"><div className="bagsense-side-label"><span>01</span><i /><span>Project overview</span></div><div><p className="section-kicker">The challenge</p><h2 id="challenge-title">Make bag pricing more<br /><em>transparent and structured.</em></h2><div className="bagsense-intro__copy"><p>BagSense AI is designed to give students and retailers a data-driven way to estimate bag prices. It uses bag characteristics such as material qualities, brand equity, and ergonomic features as inputs for valuation.</p><p>The system separates presentation, prediction logic, and stored records into a three-tier design. This makes the project easier to understand, maintain, and extend as a complete application rather than a single model file.</p></div></div></section>

        <section className="bagsense-workflow" id="workflow" aria-labelledby="workflow-title"><div className="workflow-heading"><div><p className="section-kicker">System workflow</p><h2 id="workflow-title">From bag details to<br /><em>recorded prediction.</em></h2></div><p>This workflow diagram is based on the public BagSense AI repository documentation and shows how its web interface, Flask API, machine-learning model, and MySQL records connect.</p></div><figure><img src={WORKFLOW_IMAGE} alt="BagSense AI workflow: bag inputs and training data flow through a Flask API and Random Forest model to a PHP dashboard and MySQL prediction history." /><figcaption><Workflow size={15} /> BagSense AI three-tier workflow</figcaption></figure></section>

        <section className="bagsense-capabilities" aria-labelledby="capability-title"><div className="capability-heading"><p className="section-kicker">Core capabilities</p><h2 id="capability-title">Built as a connected<br /><em>valuation system.</em></h2></div><div className="capability-grid">{capabilities.map((item, index) => { const Icon = item.icon; return <article key={item.title}><span>0{index + 1}</span><Icon size={23} /><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div></section>

        <section className="bagsense-stack" aria-labelledby="stack-title"><div className="stack-heading"><p className="section-kicker">Technologies used</p><h2 id="stack-title">The tools behind<br />the <em>system.</em></h2></div><div className="stack-list">{technologies.map((technology, index) => <article key={technology.group}><span>0{index + 1}</span><div><h3>{technology.group}</h3><p>{technology.values.join(" · ")}</p></div></article>)}</div></section>

        <section className="bagsense-repository"><div><Github size={23} /><p className="section-kicker">Explore the code</p><h2>See the model, API,<br />dashboard, and data setup.</h2><p>The repository includes the Flask API, trained model file, database schema, PHP admin panel, training notebook, supporting scripts, and project documentation.</p></div><a href={REPOSITORY_URL} target="_blank" rel="noreferrer">Open BagSense AI on GitHub <ArrowUpRight size={17} /></a></section>
      </main>
    </PortfolioLayout>
  );
}
