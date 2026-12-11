import DocumentCard from "../components/DocumentCard";
import { academicDocuments, credentialGroups } from "../content/portfolioData";

export default function DocumentsPage() {
  return (
    <div className="page">
      <section className="panel page-banner">
        <p className="eyebrow">Documents</p>
        <h1 className="section-title">Resume, Academics, and Credential Archive</h1>
        <p>
          This section collects the supporting documents behind the portfolio, including the resume, marksheets,
          project papers, certificates, internship records, and participation documents.
        </p>
      </section>

      <section className="panel">
        <div className="section-header">
          <p className="eyebrow">Essentials</p>
          <h2 className="section-title">Core profile documents</h2>
        </div>
        <div className="document-grid">
          {academicDocuments.map((item) => (
            <DocumentCard
              key={item.title}
              description={item.description}
              path={item.path}
              title={item.title}
            />
          ))}
        </div>
      </section>

      {credentialGroups.map((group) => (
        <section className="panel" key={group.title}>
          <div className="section-header">
            <p className="eyebrow">Archive</p>
            <h2 className="section-title">{group.title}</h2>
          </div>
          <div className="document-grid">
            {group.items.map((item) => (
              <DocumentCard
                key={`${group.title}-${item.title}`}
                issuer={item.issuer}
                path={item.path}
                title={item.title}
                year={item.year}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
