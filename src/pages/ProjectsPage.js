import LocalAssetFigure from "../components/LocalAssetFigure";
import { featuredProjects } from "../content/portfolioData";

export default function ProjectsPage() {
  return (
    <div className="page">
      <section className="panel page-banner">
        <p className="eyebrow">Projects</p>
        <h1 className="section-title">Case Study Gallery</h1>
        <p>
          Use this section for your strongest portfolio work. Each card is set up for your own screenshots, links,
          technology stack, and impact notes.
        </p>
      </section>

      <section className="project-grid">
        {featuredProjects.map((project) => (
          <article className="project-card" key={project.title}>
            <LocalAssetFigure
              alt={`${project.title} preview`}
              hint={`Add your project screenshot at ${project.image}`}
              src={project.image}
              title={`${project.title} image`}
              variant="landscape"
            />

            <div className="project-card__body">
              <p className="project-card__label">Project</p>
              <h2>{project.title}</h2>
              <p className="project-card__summary">{project.summary}</p>

              <div className="tag-list" aria-label={`${project.title} tech stack`}>
                {project.techStack.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              <div className="outcome-list">
                {project.outcomes.map((item) => (
                  <p className="outcome-list__item" key={item}>
                    {item}
                  </p>
                ))}
              </div>

              {project.documentPath ? (
                <a className="text-link" href={project.documentPath} rel="noreferrer" target="_blank">
                  {project.documentLabel}
                </a>
              ) : null}

              {project.githubUrl || project.demoUrl ? (
                <div className="project-card__links">
                  {project.githubUrl ? (
                    <a className="project-link" href={project.githubUrl} rel="noreferrer" target="_blank">
                      GitHub
                    </a>
                  ) : null}
                  {project.demoUrl ? (
                    <a className="project-link" href={project.demoUrl} rel="noreferrer" target="_blank">
                      Live Demo
                    </a>
                  ) : null}
                </div>
              ) : (
                <p className="helper-note">
                  Add repository and live links in `src/content/portfolioData.js` when they are ready to publish.
                </p>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
