import Link from "next/link";
import { consulting } from "@/data/consulting";
import { process, profile, projects } from "@/data/portfolio";
import { site } from "@/lib/site";
import BookingLink from "./BookingLink";
import { CommercialCaseStudies, ConsultingServices, EngagementPricing, SectionHeading, WhoWeHelp } from "./ConsultingSections";
import ContactForm from "./ContactForm";
import Expertise from "./Expertise";
import { Icon } from "./Icon";
import Playground from "./Playground";
import { Brand, PortfolioNav, Reveal } from "./PortfolioControls";
import ProjectShowcase from "./ProjectShowcase";
import SystemGraphic from "./SystemGraphic";

const contributions = ["AI reservation agents", "Intent recognition", "FAQ automation", "Structured information extraction", "AI evaluation pipelines", "Precision, recall, and F1-score evaluation", "Business-specific validation", "Prompt engineering"];

function ProfileLinks() {
  return (
    <div className="pf-profile-links">
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={17} /> LinkedIn <Icon name="external" size={14} /></a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="code" size={17} /> GitHub <Icon name="external" size={14} /></a>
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
              <p className="pf-hero-label"><i className="pf-status-dot" />{consulting.positioning}</p>
              <h1 id="hero-title">Your AI Engineering Partner. <span>From Strategy to Production.</span></h1>
              <p className="pf-hero-copy">We help AI agencies and B2B SaaS companies build, deploy and optimize reliable AI systems through custom implementations and ongoing engineering partnerships.</p>
              <div className="pf-actions">
                <BookingLink>Book a Discovery Call</BookingLink>
                <a className="pf-button pf-button-secondary" href="#case-studies">Explore Our Work <Icon name="arrow" size={17} /></a>
              </div>
            </div>
            <SystemGraphic />
          </div>
          <div className="pf-container pf-hero-footer">
            <span><span className="pf-hero-footer-mark">+</span> DESIGNED FOR PRODUCTION</span>
            <span>AGENTS <i /> RETRIEVAL <i /> AUTOMATION <i /> EVALUATION</span>
          </div>
        </section>

        <WhoWeHelp />
        <ConsultingServices />
        <CommercialCaseStudies />
        <EngagementPricing />

        <section className="pf-section pf-container" id="work" aria-labelledby="work-title">
          <Reveal><SectionHeading id="work-title" label="05 / ENGINEERING PORTFOLIO" title="Systems I’ve Built" copy="Explore the founder’s engineering portfolio, from structured data extraction to document-grounded answers. Selected projects include demos you can run." /></Reveal>
          <ProjectShowcase projects={projects} />
        </section>

        <section className="pf-section pf-band" id="playground" aria-labelledby="playground-title">
          <div className="pf-container">
            <Reveal><SectionHeading id="playground-title" label="06 / INTERACTIVE PLAYGROUND" title="Experience My AI Systems" copy="Run sample inputs through the same kinds of decisions, validation, and handoffs a production workflow needs. These interactive demonstrations use synthetic inputs and deterministic outputs, with no live AI inference." /></Reveal>
            <Playground />
          </div>
        </section>

        <section className="pf-section pf-container" id="experience" aria-labelledby="experience-title">
          <Reveal><SectionHeading id="experience-title" label="07 / PROFESSIONAL EXPERIENCE" title="AI Engineering in Production" /></Reveal>
          <div className="pf-experience">
            <article className="pf-surface pf-experience-main">
              <div className="pf-project-top"><span className="pf-icon-tile"><Icon name="layout" /></span><span className="pf-project-type">HOSPITALITY TECHNOLOGY</span></div>
              <h3>AI Engineer <span>at Hotel Res Bot UG</span></h3>
              <p>Vusal contributed to AI agents and evaluation workflows for a hotel reservation platform, focusing on how the system interprets messages, validates outputs, and measures quality.</p>
              <h4>Vusal’s contributions</h4>
              <ul className="pf-check-grid">{contributions.map((item) => <li key={item}><Icon name="check" size={15} />{item}</li>)}</ul>
            </article>
            <aside className="pf-surface pf-experience-scale" aria-label="Company platform scale">
              <p className="pf-eyebrow"><span aria-hidden="true" />COMPANY PLATFORM SCALE</p>
              <dl><div><dt>Hotels served</dt><dd>500+</dd></div><div><dt>Emails handled per day</dt><dd>≈15,000</dd></div></dl>
              <p>These figures describe the company’s platform, not Vusal’s individual output.</p>
            </aside>
          </div>
        </section>

        <section className="pf-section pf-container pf-section-ruled" id="expertise" aria-labelledby="expertise-title">
          <Reveal><SectionHeading id="expertise-title" label="08 / TECHNICAL EXPERTISE" title="From Model to Production" copy="Tools and practices we use across AI workflows, applications, and infrastructure." /></Reveal>
          <Expertise />
        </section>

        <section className="pf-section pf-band" id="process" aria-labelledby="process-title">
          <div className="pf-container pf-process-layout">
            <Reveal><SectionHeading id="process-title" label="09 / ENGINEERING PROCESS" title="An LLM call is only one step." copy="Reliable AI depends on the decisions around the model: what to measure, when to validate, and when people need to step in." /></Reveal>
            <ol className="pf-timeline">
              {process.map(([title, copy], index) => <li key={title}><span className="pf-timeline-index">{String(index + 1).padStart(2, "0")}</span><Reveal><h3>{title}</h3><p>{copy}</p></Reveal></li>)}
            </ol>
          </div>
        </section>

        <section className="pf-section pf-container" id="about" aria-labelledby="about-title">
          <div className="pf-about">
            <div className="pf-about-mark pf-surface" aria-hidden="true"><span>VN</span><p>NOVRA AI <i /> FOUNDER-LED</p></div>
            <div>
              <Reveal><SectionHeading id="about-title" label="10 / ABOUT NOVRA AI" title="Meet the Founder" /></Reveal>
              <h3>{profile.name}</h3>
              <p className="pf-founder-role">{profile.title}</p>
              <p>I&apos;m an Applied AI Engineer and the founder of Novra AI, an independent AI engineering and consulting firm helping technology companies turn complex business requirements into reliable AI systems.</p>
              <p>My experience includes developing commercial AI agents, RAG applications, automated evaluation pipelines, intelligent workflows and backend integrations.</p>
              <p>I work directly with AI agencies and SaaS companies to design, implement and optimize AI solutions that go beyond prototypes and address real production requirements.</p>
              <p>With Novra AI, clients work directly with the engineer responsible for their technical implementation.</p>
              <ProfileLinks />
            </div>
          </div>
        </section>

        <section className="pf-section pf-contact" id="contact" aria-labelledby="contact-title">
          <div className="pf-container pf-contact-layout">
            <div>
              <Reveal><SectionHeading id="contact-title" label="11 / DISCOVERY & CONTACT" title="Let's Build Your Next AI Solution." copy="Whether you need additional AI engineering capacity, a custom AI implementation or ongoing technical expertise, let's discuss how Novra AI can help." /></Reveal>
              <div className="pf-actions">
                <BookingLink>Book a Free Discovery Call</BookingLink>
                <a className="pf-button pf-button-secondary" href="#contact-form">Contact Us <Icon name="arrow" size={16} /></a>
              </div>
              <div className="pf-contact-links">
                <a href={`mailto:${profile.email}`}><Icon name="mail" size={19} />{profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={19} />Connect on LinkedIn <Icon name="external" size={15} /></a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="pf-footer">
        <div className="pf-container pf-footer-inner">
          <Brand />
          <span>© {new Date().getFullYear()} {site.name}</span>
          <Link href={site.hotelPath}>Novra AI for Hotels <Icon name="arrow" size={14} /></Link>
        </div>
      </footer>
    </div>
  );
}
