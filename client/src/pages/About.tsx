/**
 * Mohamed’s About page: graduate background, hands-on problem solving, recognizable technology icons,
 * and clearly scoped AI support tools.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { BarChart3, Bot, Code2, Cpu, Download, FileSpreadsheet, FileText, GraduationCap, MapPin, Sparkles } from "lucide-react";
import {
  SiCss,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiPython,
  SiReact,
  SiRstudioide,
} from "react-icons/si";
import fullStackResume from "@/images/Mohamed Dahir Osman Full Stack Developer Resume.pdf";
import dataAnalystResume from "@/images/Mohamed Dahir Osman Data Analyst Resume.pdf";

const skillGroups = [
  { index: "01", title: "Frontend", caption: "Building polished web interfaces", tools: [{ label: "HTML", icon: SiHtml5 }, { label: "CSS", icon: SiCss }, { label: "JavaScript", icon: SiJavascript }, { label: "React", icon: SiReact }] },
  { index: "02", title: "Backend & Data", caption: "Writing logic and working with data", tools: [{ label: "PHP", icon: SiPhp }, { label: "Laravel", icon: SiLaravel }, { label: "Python", icon: SiPython }, { label: "SQL", icon: SiMysql }] },
  { index: "03", title: "Mobile", caption: "Creating mobile application experiences", tools: [{ label: "Flutter", icon: SiFlutter }] },
  { index: "04", title: "Data Analysis", caption: "Exploring and presenting data", tools: [{ label: "Excel", icon: FileSpreadsheet }, { label: "Power BI", icon: BarChart3 }, { label: "RStudio", icon: SiRstudioide }, { label: "SQL", icon: SiMysql }] },
  { index: "05", title: "Version Control", caption: "Managing and sharing projects", tools: [{ label: "Git", icon: SiGit }, { label: "GitHub", icon: SiGithub }] },
];

const aiTools = [
  { label: "ChatGPT", detail: "Occasional support · under 20%", icon: Sparkles },
  { label: "Claude", detail: "Research and idea exploration", icon: Sparkles },
  { label: "Claude Code", detail: "Coding and problem support", icon: Code2 },
  { label: "Codex", detail: "Code exploration and debugging", icon: Cpu },
  { label: "Antigravity", detail: "Experimentation and learning", icon: Bot },
];

const FULL_STACK_RESUME = fullStackResume;
const DATA_ANALYST_RESUME = dataAnalystResume;

export default function About() {
  return (
    <PortfolioLayout>
      <main className="page-stage about-page about-page--mohamed">
        <section className="about-intro" aria-labelledby="about-title">
          <p className="hero-eyebrow"><Sparkles size={14} /> About Mohamed</p>
          <h1 id="about-title">A Computer Science graduate<br />who likes to <em>solve problems.</em></h1>
          <p>I am Mohamed Dahir Osman, a Computer Science and IT graduate from Jamhuriya University of Science &amp; Technology. I am interested in Full Stack Development, mobile applications, and Data Analysis.</p>
          <div className="about-intro__metadata"><span><GraduationCap size={14} /> Computer Science &amp; IT graduate</span><span><MapPin size={14} /> Mogadishu, Somalia</span></div>
        </section>

        <section className="about-story-card" aria-labelledby="story-title">
          <div className="story-card__label"><span>01</span><i /><span>My story</span></div>
          <div className="story-card__main">
            <p className="section-kicker">Learning through direct practice</p>
            <h2 id="story-title">I learn by facing<br />the problem <em>directly.</em></h2>
            <div className="story-card__copy">
              <p>I chose Computer Science because I enjoy solving problems with technology and creating useful digital solutions. I am especially interested in building websites, mobile applications, and working with data to understand real problems.</p>
              <p>For the last two years, I have focused on working through problems directly, step by step. I use AI as a practical learning tool to research ideas, explore solutions, prototype features, debug code, and learn faster while I build.</p>
            </div>
            <div className="ai-practice"><Sparkles size={17} /><div><b>AI-assisted learning</b><span>AI supports my research, problem solving, debugging, and project development. It complements my own learning and practical work.</span></div></div>
          </div>
        </section>

        <section className="skills-section" aria-labelledby="skills-title">
          <div className="skills-heading"><div><p className="section-kicker">Tools &amp; technologies</p><h2 id="skills-title">The stack I use<br />to <em>build and learn.</em></h2></div><p>Each tool below is shown with its recognizable technology mark. My focus is practical learning: building with the tools, understanding how they work, and improving through real projects.</p></div>
          <div className="skills-gallery">{skillGroups.map((group) => <article className="technology-card" key={group.title}><div className="technology-card__top"><span>{group.index}</span><h3>{group.title}</h3></div><p>{group.caption}</p><div className="technology-icons">{group.tools.map((tool) => { const ToolIcon = tool.icon; return <div className="technology-icon" key={tool.label} title={tool.label}><ToolIcon aria-hidden="true" /><span>{tool.label}</span></div>; })}</div></article>)}</div>
          <div className="skills-callout"><Code2 size={18} /><div><b>Practical learning mindset</b><span>I use these technologies in projects for websites, mobile applications, data analysis, and software-development practice.</span></div></div>
        </section>

        <section className="ai-tools-section" aria-labelledby="ai-tools-title">
          <div className="ai-tools-heading"><div><p className="section-kicker">AI tools</p><h2 id="ai-tools-title">AI is a support tool,<br />not the <em>whole process.</em></h2></div><p>I use AI selectively to learn, explore, debug, and solve problems. ChatGPT is an occasional tool for me, used less than 20% of the time.</p></div>
          <div className="ai-tools-grid">{aiTools.map((tool) => { const ToolIcon = tool.icon; return <article key={tool.label}><ToolIcon aria-hidden="true" /><h3>{tool.label}</h3><p>{tool.detail}</p></article>; })}</div>
        </section>

        <section className="about-opportunities" aria-labelledby="opportunities-title">
          <div className="opportunities-main"><p className="section-kicker">Opportunities</p><h2 id="opportunities-title">Open to learning,<br />building, and <em>contributing.</em></h2><p>I am open to internships, entry-level roles, project collaboration, and mentorship opportunities where I can learn from real work and contribute with consistency.</p></div>
          <div className="opportunities-list"><span>Internships</span><span>Entry-level roles</span><span>Project collaboration</span><span>Mentorship</span></div>
        </section>

        <section className="about-resumes" aria-labelledby="about-resumes-title"><div className="about-resumes__heading"><p className="section-kicker">Recruiter documents</p><h2 id="about-resumes-title">Download the version<br />that fits the <em>role.</em></h2><p>These role-specific PDFs summarize the projects, technologies, and direction most relevant to each opportunity.</p></div><div className="about-resumes__cards"><a href={FULL_STACK_RESUME} target="_blank" rel="noreferrer" download="MohamedDahirOsmanFullStackDeveloperResume.pdf"><FileText size={22} /><span>01 / Full Stack</span><h3>Full Stack Developer<br />Resume</h3><p>For web, software, mobile, API, and database-focused roles.</p><b>Open PDF <Download size={15} /></b></a><a href={DATA_ANALYST_RESUME} target="_blank" rel="noreferrer" download="MohamedDahirOsmanDataAnalystResume.pdf"><FileText size={22} /><span>02 / Data Analysis</span><h3>Data Analyst<br />Resume</h3><p>For SQL, data-cleaning, data-analysis, and reporting opportunities.</p><b>Open PDF <Download size={15} /></b></a></div></section>

        <section className="about-note"><p className="section-kicker">Personal note</p><blockquote>“I believe continuous learning, consistency, and practical project work are the best ways to become a stronger developer.”</blockquote><span>— Mohamed Dahir Osman</span></section>
      </main>
    </PortfolioLayout>
  );
}
