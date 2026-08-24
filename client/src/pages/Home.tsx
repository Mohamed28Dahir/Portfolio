/**
 * Image-led Home: the supplied professional profile visual is the complete top introduction,
 * so Mohamed’s name and role are not repeated in surrounding website text.
 */
import PortfolioLayout from "@/components/PortfolioLayout";
import { ArrowDownRight, Download, FileText, Mail, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import profileImage from "@/images/mohamed-dahir-linkedin-profile.png";
import fullStackResume from "@/images/Mohamed Dahir Osman Full Stack Developer Resume.pdf";
import dataAnalystResume from "@/images/Mohamed Dahir Osman Data Analyst Resume.pdf";

const PROFILE_SCREEN = profileImage;
const FULL_STACK_RESUME = fullStackResume;
const DATA_ANALYST_RESUME = dataAnalystResume;

function downloadProfileOverview() {
  const summary = `Mohamed Dahir Osman\nComputer Science and IT Graduate · Full Stack Developer · Data Analyst\n\nComputer Science and IT graduate from Jamhuriya University of Science & Technology.\n\nAreas of focus: Data Analysis, Full Stack Development, mobile applications, web development, SQL, data cleaning, and analytical tools.\n\nOpen to internships, entry-level roles, project collaboration, and mentorship.\n\nLocation: Mogadishu, Banaadir, Somalia\nEmail: mohameddahirosman57@gmail.com\nWhatsApp: +252 613040142\nDevelopment Projects: https://github.com/Mohamed28Dahir\nData & Analytics Projects: https://github.com/mohameddahir57\n`;
  const url = URL.createObjectURL(new Blob([summary], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "mohamed-dahir-osman-profile-overview.txt";
  link.click();
  URL.revokeObjectURL(url);
}

export default function Home() {
  return (
    <PortfolioLayout>
      <main className="page-stage home-page">
        <section className="home-hero home-hero--profile" aria-label="Professional profile for Mohamed Dahir Osman">
          <div className="home-profile-hero__frame">
            <img src={PROFILE_SCREEN} alt="Professional profile image for Mohamed Dahir Osman, showing his name, role, technologies, portrait, contact details, and university." />
          </div>
        </section>

        <section className="home-proof" aria-label="Professional summary">
          <article><span>01</span><h2>Computer Science<br />&amp; IT graduate</h2><p>Jamhuriya University of Science &amp; Technology</p></article>
          <article><span>02</span><h2>Full Stack<br />Development &amp;<br />Data Analysis</h2><p>Developing practical skills in web, mobile, and data-analysis projects.</p></article>
          <article><span>03</span><h2>Ready to<br />contribute</h2><p>Open to internships, entry-level roles, collaboration, and mentorship.</p></article>
        </section>

        <section className="home-resume-downloads" aria-labelledby="home-resumes-title">
          <div className="home-resume-downloads__intro"><p className="section-kicker">Resume &amp; CV</p><h2 id="home-resumes-title">Choose the resume<br />for the <em>right opportunity.</em></h2><p>Download the role-specific PDF that best fits the position you are hiring for. Each resume includes selected projects, skills, and public professional links.</p></div>
          <div className="home-resume-downloads__cards"><a href={FULL_STACK_RESUME} target="_blank" rel="noreferrer" download="MohamedDahirOsmanFullStackDeveloperResume.pdf"><FileText size={23} /><span>01 / Development</span><h3>Full Stack<br />Developer Resume</h3><p>Web, mobile, APIs, databases, and practical software projects.</p><b>Open PDF <Download size={15} /></b></a><a href={DATA_ANALYST_RESUME} target="_blank" rel="noreferrer" download="MohamedDahirOsmanDataAnalystResume.pdf"><FileText size={23} /><span>02 / Data</span><h3>Data Analyst<br />Resume</h3><p>SQL, data cleaning, analysis-ready datasets, and machine-learning projects.</p><b>Open PDF <Download size={15} /></b></a></div>
        </section>

        <section className="home-direction">
          <div><p className="section-kicker">What I am building toward</p><h2>Turning information into<br /><em>reliable decisions.</em></h2></div>
          <div className="direction-copy"><p>I am building strong skills as a Data Analyst and developer. My core focus is learning how raw data becomes useful insight through analysis, research, and thoughtful application design.</p><Link href="/about">Read my story <ArrowDownRight size={16} /></Link></div>
        </section>

        <section className="home-contact-banner">
          <div><p className="section-kicker">Let’s connect</p><h2>Looking for a data-minded<br />developer?</h2></div>
          <div className="banner-actions"><a href="https://wa.me/252613040142" target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp Mohamed</a><a href="mailto:mohameddahirosman57@gmail.com"><Mail size={16} /> Email Mohamed</a><button type="button" onClick={downloadProfileOverview}><Download size={15} /> Download overview</button></div>
        </section>
      </main>
    </PortfolioLayout>
  );
}
