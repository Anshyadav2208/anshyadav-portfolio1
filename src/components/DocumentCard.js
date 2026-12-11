export default function DocumentCard({ title, issuer, year, path, description }) {
  return (
    <article className="document-card">
      <div className="document-card__icon" aria-hidden="true">
        PDF
      </div>
      <div className="document-card__body">
        <p className="document-card__eyebrow">{issuer || "Document"}</p>
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
        {year ? <p className="document-card__meta">{year}</p> : null}
      </div>
      <div className="document-card__actions">
        <a className="button button--ghost" href={path} rel="noreferrer" target="_blank">
          Open
        </a>
        <a className="text-link" download href={path}>
          Download
        </a>
      </div>
    </article>
  );
}
