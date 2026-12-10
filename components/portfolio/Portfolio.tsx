import Link from "next/link";
import { process, profile, projects, services } from "@/data/portfolio";
import { site } from "@/lib/site";
import ContactForm from "./ContactForm";
import Expertise from "./Expertise";
import { Icon } from "./Icon";
import Playground from "./Playground";
import { Brand, PortfolioNav, Reveal } from "./PortfolioControls";
import ProjectShowcase from "./ProjectShowcase";
import SystemGraphic from "./SystemGraphic";

const contributions = ["AI reservation agents", "Intent recognition", "FAQ automation", "Structured information extraction", "AI evaluation pipelines", "Precision, recall, and F1-score evaluation", "Business-specific validation", "Prompt engineering"];

function SectionHeading({ id, label, title, copy }: { id: string; label: string; title: string; copy?: string }) {
  return (
    <div className="pf-section-heading">
      <p className="pf-eyebrow"><span aria-hidden="true" />{label}</p>
      <h2 id={id}>{title}</h2>
      {copy && <p className="pf-section-copy">{copy}</p>}
    </div>
  );
}

function ProfileLinks() {
  return (
    <div className="pf-profile-links">
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={17} /> LinkedIn <Icon name="external" size={14} /></a>
      <a href={profile.youtube} target="_blank" rel="noopener noreferrer"><Icon name="youtube" size={17} /> YouTube <Icon name="external" size={14} /></a>
      <a href={`mailto:${profile.email}`}><Icon name="mail" size={17} /> Email <Icon name="external" size={14} /></a>
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className="pf" id="top">
      <PortfolioNav />
      <main id="main-content" tabIndex={-1}>
        <section className="pf-hero" aria-labelledby="hero-title">
          <div className="pf-container pf-hero-grid">
            <div className="pf-hero-content">
              <p className="pf-hero-label"><i className="pf-status-dot" /> AI &amp; FULL-STACK ENGINEER</p>
              <h1 id="hero-title">Building AI Systems That Solve <span>Real Business Problems.</span></h1>
              <p className="pf-hero-copy">I design and develop intelligent AI agents, RAG systems, automation workflows, and scalable full-stack applications that transform complex business processes into reliable software.</p>
              <div className="pf-actions">
                <a className="pf-button pf-button-primary" href="#work">Explore My Work <Icon name="arrow" size={17} /></a>
                <a className="pf-button pf-button-secondary" href="#contact">Let&apos;s Work Together <Icon name="external" size={16} /></a>
              </div>
            </div>
            <SystemGraphic />
          </div>
          <div className="pf-container pf-hero-footer">
            <span><span className="pf-hero-footer-mark">+</span> DESIGNED FOR PRODUCTION</span>
            <span>AGENTS <i /> RETRIEVAL <i /> AUTOMATION <i /> EVALUATION</span>
          </div>
        </section>

        <section className="pf-section pf-container" id="work" aria-labelledby="work-title">
          <Reveal><SectionHeading id="work-title" label="01 / SELECTED WORK" title="Systems I’ve built." copy="From unstructured emails to grounded answers. See what each system does, how it fits into a business workflow, and where you can try it." /></Reveal>
          <ProjectShowcase projects={projects} />
        </section>

        <section className="pf-section pf-band" id="playground" aria-labelledby="playground-title">
          <div className="pf-container">
            <Reveal><SectionHeading id="playground-title" label="02 / INTERACTIVE PLAYGROUND" title="Experience My AI Systems" copy="Run sample inputs through the same kinds of decisions, validation, and handoffs a production workflow needs. These interactive demonstrations use synthetic inputs and deterministic outputs, with no live AI inference." /></Reveal>
            <Playground />
          </div>
        </section>

        <section className="pf-section pf-container" id="experience" aria-labelledby="experience-title">
          <Reveal><SectionHeading id="experience-title" label="03 / PROFESSIONAL EXPERIENCE" title="AI engineering in production." /></Reveal>
          <div className="pf-experience">
            <article className="pf-surface pf-experience-main">
              <div className="pf-project-top"><span className="pf-icon-tile"><Icon name="layout" /></span><span className="pf-project-type">HOSPITALITY TECHNOLOGY</span></div>
              <h3>AI Engineer <span>at Hotel Res Bot UG</span></h3>
              <p>I contributed to AI agents and evaluation workflows for a hotel reservation platform, focusing on how the system interprets messages, validates outputs, and measures quality.</p>
              <h4>My contributions</h4>
              <ul className="pf-check-grid">{contributions.map((item) => <li key={item}><Icon name="check" size={15} />{item}</li>)}</ul>
            </article>
            <aside className="pf-surface pf-experience-scale" aria-label="Company platform scale">
              <p className="pf-eyebrow"><span aria-hidden="true" />COMPANY PLATFORM SCALE</p>
              <dl><div><dt>Hotels served</dt><dd>500+</dd></div><div><dt>Emails handled per day</dt><dd>≈15,000</dd></div></dl>
              <p>These figures describe the company’s platform, not my individual output.</p>
            </aside>
          </div>
        </section>

        <section className="pf-section pf-container pf-section-ruled" id="expertise" aria-labelledby="expertise-title">
          <Reveal><SectionHeading id="expertise-title" label="04 / TECHNICAL EXPERTISE" title="From model to production." copy="Tools and practices I use across AI workflows, applications, and infrastructure." /></Reveal>
          <Expertise />
        </section>

        <section className="pf-section pf-band" id="process" aria-labelledby="process-title">
          <div className="pf-container pf-process-layout">
            <Reveal><SectionHeading id="process-title" label="05 / ENGINEERING PROCESS" title="An LLM call is only one step." copy="Reliable AI depends on the decisions around the model: what to measure, when to validate, and when people need to step in." /></Reveal>
            <ol className="pf-timeline">
              {process.map(([title, copy], index) => <li key={title}><span className="pf-timeline-index">{String(index + 1).padStart(2, "0")}</span><Reveal><h3>{title}</h3><p>{copy}</p></Reveal></li>)}
            </ol>
          </div>
        </section>

        <section className="pf-section pf-container" id="services" aria-labelledby="services-title">
          <Reveal><SectionHeading id="services-title" label="06 / SERVICES" title="How I can help." copy="For founders, engineering teams, and agencies looking to build or integrate AI into real workflows." /></Reveal>
          <div className="pf-service-grid">
            {services.map(([title, copy, icon]) => <article key={title} className="pf-surface pf-service"><span className="pf-icon-tile"><Icon name={icon} size={19} /></span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </section>

        <section className="pf-section pf-container pf-section-ruled" id="about" aria-labelledby="about-title">
          <div className="pf-about">
            <div className="pf-about-mark pf-surface" aria-hidden="true"><span>VN</span><p>VUSAL NOVRUZOV <i /> ENGINEER</p></div>
            <div>
              <Reveal><SectionHeading id="about-title" label="07 / ABOUT ME" title="I’m Vusal Novruzov." copy="I’m an AI and full-stack software engineer focused on building practical, reliable AI-powered applications." /></Reveal>
              <p>I work end to end, from understanding the business problem to designing, evaluating, and deploying the software. I can own a project independently or work alongside an existing engineering team, with evaluation built into the development process.</p>
              <ProfileLinks />
            </div>
          </div>
        </section>

        <section className="pf-section pf-contact" id="contact" aria-labelledby="contact-title">
          <div className="pf-container pf-contact-layout">
            <div>
              <Reveal><SectionHeading id="contact-title" label="08 / GET IN TOUCH" title="Let's Build Something Intelligent." copy="Whether you need an AI-powered product, an intelligent automation system, or an experienced engineering partner, let's discuss how I can help." /></Reveal>
              <div className="pf-contact-links">
                <a href={`mailto:${profile.email}`}><Icon name="mail" size={19} />{profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={19} />Connect on LinkedIn <Icon name="external" size={15} /></a>
              </div>
              <a className="pf-button pf-button-secondary" href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Book a call <Icon name="external" size={16} /></a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="pf-footer">
        <div className="pf-container pf-footer-inner">
          <Brand />
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <Link href={site.hotelPath}>Novra AI for hotels <Icon name="external" size={14} /></Link>
        </div>
      </footer>
    </div>
  );
}
