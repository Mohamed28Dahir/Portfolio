/**
 * NexEvent case study: repository-grounded multi-role event coordination platform detail page.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { ArrowLeft, ArrowUpRight, BarChart3, CalendarDays, CheckCircle2, ClipboardList, Github, ShieldCheck, Sparkles, UserRoundCheck, Workflow } from "lucide-react";
import { Link } from "wouter";
import nexEventImage from "@/images/nexevent-ems.png";

const REPOSITORY_URL = "https://github.com/Mohamed28Dahir/NexEvent-EMS";

const capabilities = [
  { icon: CalendarDays, title: "Event coordination", text: "Administrators can create and list events with the information participants need to discover and choose upcoming activities." },
  { icon: ClipboardList, title: "Registration workflow", text: "Users submit registration requests that move into a clear pending queue for review, approval, or rejection." },
  { icon: UserRoundCheck, title: "Status tracking", text: "Participant dashboards make registration status visible through Approved, Pending, and Rejected states." },
  { icon: BarChart3, title: "Admin oversight", text: "Administration tools use dynamic metrics and charts to monitor event popularity, user growth, and platform activity." },
];

const technologies = [
  { group: "Platform foundation", values: ["PHP 8.x", "Sessions", "Composer", "Shared components"] },
  { group: "Data & workflow", values: ["MySQL", "Events", "Users", "Registrations", "database.sql"] },
  { group: "Interface & insight", values: ["Bootstrap 5.3", "Custom CSS", "Chart.js", "FontAwesome 6"] },
];

const journey = [
  { number: "01", title: "Create & discover", text: "Administrators publish event information while users browse activities that match their interests." },
  { number: "02", title: "Register & review", text: "A registration request enters a pending queue where administrators can approve or reject it." },
  { number: "03", title: "Track & manage", text: "Users track their status while administrators review event, participant, and platform metrics." },
];

export default function NexEventDetail() {
  return (
    <PortfolioLayout>
      <main className="page-stage nexevent-page">
        <section className="nexevent-hero" aria-labelledby="nexevent-title">
          <div className="nexevent-hero__eyebrow"><Link href="/projects"><ArrowLeft size={14} /> All projects</Link><span><Sparkles size={14} /> Featured case study</span></div>
          <div className="nexevent-hero__grid"><div className="nexevent-hero__copy"><p className="section-kicker">Multi-role event coordination</p><h1 id="nexevent-title">NexEvent<br /><em>EMS.</em></h1><p>An event-management platform that brings event discovery, participant registration, approval workflows, and administrator oversight into one structured experience.</p><div className="nexevent-hero__actions"><a href={REPOSITORY_URL} target="_blank" rel="noreferrer"><Github size={16} /> Open GitHub repository</a><a className="nexevent-hero__quiet-action" href="#nexevent-journey">View project details <ArrowUpRight size={16} /></a></div></div><div className="nexevent-hero__visual"><img src={nexEventImage} alt="NexEvent EMS project visual." style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "1.5rem" }} /></div></div>
          <div className="nexevent-hero__signals"><span>PHP + MySQL</span><i /><span>Registration queue</span><i /><span>Role portals</span><i /><span>Chart.js insights</span></div>
        </section>

        <section className="nexevent-intro" aria-labelledby="nexevent-overview-title"><div className="nexevent-side-label"><span>01</span><i /><span>Project overview</span></div><div><p className="section-kicker">The platform</p><h2 id="nexevent-overview-title">Events made easier<br /><em>to coordinate.</em></h2><div className="nexevent-intro__copy"><p>NexEvent is designed as a centralized event-coordination system for organizers and participants. Administrators can curate events and oversee registrations, while users have a focused portal for discovering activities and submitting participation requests.</p><p>The project’s lifecycle makes registration status transparent rather than hidden. A request can be reviewed through an approval workflow, then tracked through the user portal while administrative views monitor broader event and participant activity.</p></div></div></section>

        <section className="nexevent-journey" id="nexevent-journey" aria-labelledby="nexevent-journey-title"><div className="nexevent-journey__heading"><div><p className="section-kicker">Event lifecycle</p><h2 id="nexevent-journey-title">From event creation<br /><em>to participation status.</em></h2></div><p>This workflow is based on the public NexEvent documentation and its structured administrator and participant journey.</p></div><div className="nexevent-journey__map">{journey.map((step, index) => <article key={step.number}><span>{step.number}</span><CalendarDays size={27} /><h3>{step.title}</h3><p>{step.text}</p>{index < journey.length - 1 && <i className="nexevent-flow-link"><Workflow size={19} /></i>}</article>)}</div></section>

        <section className="nexevent-capabilities" aria-labelledby="nexevent-capabilities-title"><div className="nexevent-capabilities__heading"><p className="section-kicker">Core capabilities</p><h2 id="nexevent-capabilities-title">Registration made<br /><em>more transparent.</em></h2></div><div className="nexevent-capability-grid">{capabilities.map((item, index) => { const Icon = item.icon; return <article key={item.title}><span>0{index + 1}</span><Icon size={23} /><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div></section>

        <section className="nexevent-stack" aria-labelledby="nexevent-stack-title"><div className="nexevent-stack__heading"><p className="section-kicker">Technologies used</p><h2 id="nexevent-stack-title">The tools behind<br /><em>the event flow.</em></h2></div><div className="nexevent-stack__list">{technologies.map((technology, index) => <article key={technology.group}><span>0{index + 1}</span><div><h3>{technology.group}</h3><p>{technology.values.join(" · ")}</p></div></article>)}</div></section>

        <section className="nexevent-repository"><div><Github size={23} /><p className="section-kicker">Explore the code</p><h2>See the portals, event flow,<br />and management structure.</h2><p>The public repository includes the administrative module, authentication logic, user portal, database schema, shared components, and project configuration.</p></div><a href={REPOSITORY_URL} target="_blank" rel="noreferrer">Open NexEvent on GitHub <ArrowUpRight size={17} /></a></section>
      </main>
    </PortfolioLayout>
  );
}
