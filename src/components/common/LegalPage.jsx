import { Link } from "react-router";

import {
  ArrowLeft,
  ArrowRight,
  FileText,
  AlertCircle,
  CalendarDays,
} from "lucide-react";

function LegalPage({
  title,
  eyebrow,
  description,
  sections,
}) {
  return (
    <main className="legal-page">

      {/* HERO */}

      <section className="legal-hero">

        <div className="container">

          <span className="eyebrow">
            <FileText size={15} />
            {eyebrow}
          </span>

          <h1>{title}</h1>

          <p>{description}</p>

          <div className="legal-meta">

            <span>
              <CalendarDays size={15} />
              Effective date: To be confirmed
            </span>

            <span>
              Last updated: To be confirmed
            </span>

          </div>

        </div>

      </section>

      {/* LEGAL DOCUMENT */}

      <section className="legal-content section">

        <div className="container legal-layout">

          {/* TABLE OF CONTENTS */}

          <aside className="legal-sidebar">

            <div className="legal-sidebar__inner">

              <h2>On This Page</h2>

              <nav aria-label="Legal page contents">

                {sections.map((section, index) => (
                  <a
                    href={`#${section.id}`}
                    key={section.id}
                  >
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {section.title}
                  </a>
                ))}

              </nav>

              <div className="legal-sidebar__back">

                <Link to="/">
                  <ArrowLeft size={15} />
                  Back to Homepage
                </Link>

              </div>

            </div>

          </aside>

          {/* MAIN CONTENT */}

          <article className="legal-document">

            {/* Draft Warning */}

            <div className="legal-draft-notice" role="note">

              <AlertCircle size={20} />

              <div>

                <strong>
                  DRAFT — Pending Company Approval
                </strong>

                <p>
                  This document is a preliminary content draft.
                  It must be reviewed, completed and approved
                  by findoSoft before publication.
                  Bracketed placeholders require verified
                  company information.
                </p>

              </div>

            </div>

            {/* Sections */}

            {sections.map((section, index) => (
              <section
                className="legal-section"
                id={section.id}
                key={section.id}
              >

                <span className="legal-section__number">
                  SECTION {String(index + 1).padStart(2, "0")}
                </span>

                <h2>{section.title}</h2>

                {section.paragraphs?.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>
                    {paragraph}
                  </p>
                ))}

                {section.items && (
                  <ul>
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        <ArrowRight size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  <div className="legal-section__note">
                    <strong>Company confirmation required</strong>
                    <p>{section.note}</p>
                  </div>
                )}

              </section>
            ))}

            {/* Draft Closing */}

            <div className="legal-document__closing">

              <AlertCircle size={18} />

              <p>
                This draft is not the final approved legal
                document. Do not treat it as a representation
                of finalized contractual terms until the
                company has reviewed and approved it.
              </p>

            </div>

          </article>

        </div>

      </section>

    </main>
  );
}

export default LegalPage;