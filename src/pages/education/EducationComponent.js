import React from "react";
import { Fade } from "react-reveal";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/pageHeader/PageHeader";
import TopButton from "../../components/topButton/TopButton";
import { useLocale } from "../../i18n/LocaleContext";
import "./EducationComponent.css";

export default function Education(props) {
  const { portfolio, t } = useLocale();
  const { degrees, spokenLanguages } = portfolio;
  return (
    <div className="page">
      <Header theme={props.theme} />
      <PageHeader
        eyebrow={t("education.eyebrow")}
        title={t("education.heading")}
        description={t("education.subheading")}
      />
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">{t("education.degrees")}</h2>
          </div>
          <div className="degree-list">
            {degrees.degrees.map((degree) => (
              <Fade key={degree.title} bottom duration={800} distance="20px">
                <div className="card degree-card">
                  <div className="degree-head">
                    <div>
                      <h3 className="degree-school">{degree.title}</h3>
                      <p className="degree-program">{degree.subtitle}</p>
                    </div>
                    <span className="chip">{degree.duration}</span>
                  </div>
                  {degree.descriptions.map((line) => (
                    <p key={line} className="degree-description">
                      {line}
                    </p>
                  ))}
                  {degree.website_link && (
                    <a
                      className="text-link"
                      href={degree.website_link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("education.visitWebsite")} ↗
                    </a>
                  )}
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">{t("education.languages")}</h2>
          </div>
          <div className="language-grid">
            {spokenLanguages.languages.map((lang) => (
              <div key={lang.name} className="card language-card">
                <span className="language-name">{lang.name}</span>
                <span className="muted">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
