import React from "react";
import { Fade } from "react-reveal";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/pageHeader/PageHeader";
import TopButton from "../../components/topButton/TopButton";
import { useLocale } from "../../i18n/LocaleContext";
import "./Achievements.css";

function AchievementCard({ item, t }) {
  return (
    <div className="card achievement-card">
      {item.certificate_image && (
        <a
          className="achievement-cert"
          href={item.certificate_link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("achievements.viewCertificate")}
        >
          <img
            src={require(`../../assets/images/${item.certificate_image}`)}
            alt={item.title}
          />
        </a>
      )}
      <div className="achievement-body">
        <div className="achievement-meta">
          <span className="chip">{item.duration}</span>
          <span className="muted">{item.location}</span>
        </div>
        <h3 className="achievement-title">{item.title}</h3>
        <p className="achievement-org">
          {item.company_url ? (
            <a
              className="text-link"
              href={item.company_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.company}
            </a>
          ) : (
            item.company
          )}
        </p>
        <p className="achievement-description">{item.description}</p>
        {item.certificate_link && (
          <a
            className="text-link"
            href={item.certificate_link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("achievements.viewCertificate")} ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function Achievements(props) {
  const { portfolio, t } = useLocale();
  const { experience } = portfolio;
  return (
    <div className="page">
      <Header theme={props.theme} />
      <PageHeader
        eyebrow={experience.subtitle}
        title={experience.title}
        description={experience.description}
      />
      {experience.sections
        .filter((section) => section.experiences.length > 0)
        .map((section) => (
          <section key={section.id} className="section" id={section.id}>
            <div className="container">
              <div className="section-head">
                <h2 className="section-title">{section.title}</h2>
              </div>
              <div className="achievement-list">
                {section.experiences.map((item) => (
                  <Fade key={item.title} bottom duration={800} distance="20px">
                    <AchievementCard item={item} t={t} />
                  </Fade>
                ))}
              </div>
            </div>
          </section>
        ))}
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
