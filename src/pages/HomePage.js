import { Link } from "react-router-dom";
import LocalAssetFigure from "../components/LocalAssetFigure";
import {
  academicDocuments,
  experienceHighlights,
  featuredProjects,
  focusAreas,
  hero,
  siteMeta,
  socialLinks,
  spotlightStats,
  storyBlocks,
} from "../content/portfolioData";

export default function HomePage() {
  return (
    <div className="page page--home">
      <section className="hero panel panel--hero">
        <div className="hero__copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="hero__name">{hero.title}</h1>
          <p className="hero__headline">{siteMeta.ownerName} | {siteMeta.shortRole}</p>
          <p className="hero__about">{hero.intro}</p>
          <p className="hero__availability">{hero.availability}</p>

          <div className="hero__actions">
            <Link className="button" to={hero.primaryCta.to}>
              {hero.primaryCta.label}
            </Link>
            <Link className="button button--ghost" to={hero.secondaryCta.to}>
              {hero.secondaryCta.label}
            </Link>
            {siteMeta.resumePath ? (
              <a className="text-link" download href={siteMeta.resumePath}>
                Download Resume
              </a>
            ) : null}
          </div>

          <div className="hero__socials">
            {socialLinks.map((item) => (
              <a className="contact-link" href={item.href} key={item.label} rel="noreferrer" target="_blank">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <LocalAssetFigure
          alt={`${siteMeta.ownerName} profile`}
          hint="Replace this with your own headshot in /public/assets/profile."
          src={siteMeta.profileImage}
          title="Profile"
          variant="portrait"
        />
      </section>

      <section className="stats-grid">
        {spotlightStats.map((item) => (
          <article className="stat-card" key={item.label}>
            <p className="stat-card__value">{item.value}</p>
            <p className="stat-card__label">{item.label}</p>
          </article>
        ))}
      </section>

      <section className="content-grid">
        {storyBlocks.map((block) => (
          <article className="panel" key={block.title}>
            <div className="section-header">
              <p className="eyebrow">Story</p>
              <h2 className="section-title">{block.title}</h2>
            </div>
            <p className="section-copy">{block.body}</p>
          </article>
        ))}
      </section>

      <section className="panel">
        <div className="section-header">
          <p className="eyebrow">Strengths</p>
          <h2 className="section-title">What this portfolio can communicate</h2>
        </div>

        <div className="skills-grid">
          {focusAreas.map((area) => (
            <article className="feature-card feature-card--static" key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="section-header">
          <p className="eyebrow">Selected Work</p>
          <h2 className="section-title">Featured project snapshots</h2>
        </div>

        <div className="project-strip">
          {featuredProjects.slice(0, 2).map((project) => (
            <article className="mini-project-card" key={project.title}>
              <p className="project-card__label">Featured</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tag-list" aria-label={`${project.title} stack`}>
                {project.techStack.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <Link className="text-link" to="/projects">
          Browse full project section
        </Link>
      </section>

      <section className="panel">
        <div className="section-header">
          <p className="eyebrow">Documents</p>
          <h2 className="section-title">Core academic and professional files</h2>
        </div>

        <div className="project-strip">
          {academicDocuments.map((item) => (
            <article className="mini-project-card" key={item.title}>
              <p className="project-card__label">File</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a className="text-link" href={item.path} rel="noreferrer" target="_blank">
                Open document
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="section-header">
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">Recent highlights</h2>
        </div>

        <div className="timeline-grid">
          {experienceHighlights.map((item) => (
            <article className="education-card" key={`${item.title}-${item.period}`}>
              <span>{item.period}</span>
              <h3>{item.title}</h3>
              <p className="timeline-card__org">{item.organization}</p>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-strip">
        <Link className="feature-card" to="/projects">
          <p className="eyebrow">Projects</p>
          <h3>Show real case studies</h3>
          <p>Replace screenshots and summaries to turn the work section into your strongest proof.</p>
        </Link>
        <Link className="feature-card" to="/certificates">
          <p className="eyebrow">Credentials</p>
          <h3>Update certificates fast</h3>
          <p>Each credential card is ready for your own documents, issuers, and completion years.</p>
        </Link>
        <Link className="feature-card" to="/contact">
          <p className="eyebrow">Contact</p>
          <h3>Make outreach easy</h3>
          <p>Keep email, social links, and a simple contact form in one clean place.</p>
        </Link>
        <Link className="feature-card" to="/documents">
          <p className="eyebrow">Archive</p>
          <h3>Open the supporting documents</h3>
          <p>Resume, marksheets, internship records, certificates, and research files are organized in one section.</p>
        </Link>
      </section>
    </div>
  );
}
