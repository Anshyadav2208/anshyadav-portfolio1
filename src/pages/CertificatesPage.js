import LocalAssetFigure from "../components/LocalAssetFigure";
import DocumentCard from "../components/DocumentCard";
import { credentialGroups, featuredCertificates } from "../content/portfolioData";

export default function CertificatesPage() {
  return (
    <div className="page">
      <section className="panel page-banner">
        <p className="eyebrow">Credentials</p>
        <h1 className="section-title">Certificates and Proof of Learning</h1>
        <p>
          This section highlights conference participation, certifications, workshops, hackathons, and internship
          records collected across academic and technical learning activities.
        </p>
      </section>

      <section className="certificate-grid">
        {featuredCertificates.map((certificate) => (
          <article className="certificate-card" key={`${certificate.issuer}-${certificate.title}`}>
            <LocalAssetFigure
              alt={`${certificate.title} certificate`}
              hint={`Add the certificate image to ${certificate.image}`}
              src={certificate.image}
              title={certificate.title}
              variant="certificate"
            />

            <div className="certificate-card__body">
              <h2>{certificate.title}</h2>
              <p className="certificate-card__meta">
                <strong>{certificate.issuer}</strong>
                {certificate.year ? ` | ${certificate.year}` : ""}
              </p>
            </div>
          </article>
        ))}
      </section>

      {credentialGroups.map((group) => (
        <section className="panel" key={group.title}>
          <div className="section-header">
            <p className="eyebrow">Category</p>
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
