import { audiences, caseStudies, consulting, engagements, services } from "@/data/consulting";
import BookingLink from "./BookingLink";
import { Icon } from "./Icon";
import { Reveal } from "./PortfolioControls";

export function SectionHeading({ id, label, title, copy }: { id: string; label: string; title: string; copy?: string }) {
  return (
    <div className="pf-section-heading">
      <p className="pf-eyebrow"><span aria-hidden="true" />{label}</p>
      <h2 id={id}>{title}</h2>
      {copy && <p className="pf-section-copy">{copy}</p>}
    </div>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="pf-check-grid pf-check-list">
      {items.map((item) => <li key={item}><Icon name="check" size={15} />{item}</li>)}
    </ul>
  );
}

export function WhoWeHelp() {
  return (
    <section className="pf-section pf-container" id="who-we-help" aria-labelledby="audience-title">
      <Reveal><SectionHeading id="audience-title" label="01 / WHO WE HELP" title="Who We Help" copy={`Founder-led AI engineering for agencies and technology companies across the ${consulting.markets[0]}, ${consulting.markets[1]} and ${consulting.markets[2]}.`} /></Reveal>
      <div className="pf-audience-grid">
        {audiences.map(({ title, icon, description, benefits }) => (
          <article key={title} className="pf-surface pf-service pf-audience">
            <span className="pf-icon-tile"><Icon name={icon} size={19} /></span>
            <h3>{title}</h3>
            <p>{description}</p>
            <CheckList items={benefits} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function ConsultingServices() {
  return (
    <section className="pf-section pf-band" id="services" aria-labelledby="services-title">
      <div className="pf-container">
        <Reveal><SectionHeading id="services-title" label="02 / SERVICES" title="Applied AI Engineering Services" /></Reveal>
        <div className="pf-service-grid">
          {services.map(([title, copy, icon]) => (
            <article key={title} className="pf-surface pf-service"><span className="pf-icon-tile"><Icon name={icon} size={19} /></span><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CommercialCaseStudies() {
  return (
    <section className="pf-section pf-container" id="case-studies" aria-labelledby="case-studies-title">
      <Reveal><SectionHeading id="case-studies-title" label="03 / COMMERCIAL WORK" title="Featured Commercial Case Studies" copy="Selected commercial work by Novra AI’s founder, covering document verification, reservation routing and knowledge synchronization." /></Reveal>
      <div className="pf-commercial-grid">
        {caseStudies.map((study) => (
          <article key={study.title} className="pf-surface pf-commercial-card pf-study">
            <div className="pf-project-top">
              <span className="pf-icon-tile"><Icon name={study.icon} size={19} /></span>
              <span className="pf-project-type">{study.industry}</span>
            </div>
            <h3>{study.title}</h3>
            <dl className="pf-case-content">
              <dt>Business challenge</dt><dd>{study.challenge}</dd>
              <dt>Solution</dt><dd>{study.solution}</dd>
            </dl>
            <ul className="pf-tag-list" aria-label="Case study topics">{study.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <details className="pf-case">
              <summary>Technical contributions and results <Icon name="chevron" size={17} /></summary>
              <div className="pf-study-details">
                {study.agents && <><h4>Specialized agents</h4><CheckList items={study.agents} /></>}
                <h4>Technical contributions</h4>
                <CheckList items={study.contributions} />
                {study.value && <><h4>Value delivered</h4><p>{study.value}</p></>}
                {study.results && (
                  <dl className="pf-study-results">
                    {study.results.map(({ scope, detail }) => <div key={scope}><dt>{scope}</dt><dd>{detail}</dd></div>)}
                  </dl>
                )}
              </div>
            </details>
          </article>
        ))}
      </div>
      <a className="pf-button pf-button-secondary pf-commercial-cta" href="#work">Explore All Projects <Icon name="arrow" size={17} /></a>
    </section>
  );
}

export function EngagementPricing() {
  return (
    <section className="pf-section pf-band" id="pricing" aria-labelledby="pricing-title">
      <div className="pf-container">
        <Reveal><SectionHeading id="pricing-title" label="04 / PRICING & ENGAGEMENTS" title="Flexible Ways to Work Together" copy="Start with a technical audit, scope a custom build, or bring in ongoing AI engineering support. All prices are in USD." /></Reveal>
        <div className="pf-commercial-grid pf-pricing-grid">
          {engagements.map(({ title, price, period, billing, features, scope, cta }, index) => (
            <article key={title} className={`pf-surface pf-commercial-card pf-price-card${period ? " pf-price-featured" : ""}`}>
              <div className="pf-price-top">
                <span className="pf-project-type">Engagement {String(index + 1).padStart(2, "0")}</span>
                {period && <span className="pf-badge">ONGOING PARTNERSHIP</span>}
              </div>
              <h3>{title}</h3>
              <p className="pf-price">{price}{period && <span>{period}</span>}</p>
              <p className="pf-price-billing">{billing}</p>
              <CheckList items={features} />
              {scope && <p className="pf-price-scope">{scope}</p>}
              <BookingLink variant={period ? "primary" : "secondary"}>{cta}</BookingLink>
            </article>
          ))}
        </div>
        <p className="pf-pricing-note">Pricing depends on project complexity, technical requirements and agreed delivery scope. All engagements begin with a discovery conversation.</p>
      </div>
    </section>
  );
}
