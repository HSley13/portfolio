import React from "react";
import { Link } from "react-router-dom";
import "./Greeting.css";
import { useLocale } from "../../i18n/LocaleContext";
import { Fade } from "react-reveal";
import heroPhoto from "../../assets/images/sley_hortes.png";

export default function Greeting() {
  const { portfolio, projects, t } = useLocale();
  const {
    greeting,
    experience,
    spokenLanguages,
    contactPageData,
    socialMediaLinks,
  } = portfolio;
  const honors = experience.sections.reduce(
    (n, section) => n + section.experiences.length,
    0
  );
  const stats = [
    { value: projects.data.length, label: t("home.statProjects") },
    { value: honors, label: t("home.statHonors") },
    { value: spokenLanguages.languages.length, label: t("home.statLanguages") },
  ];

  return (
    <section className="hero" id="greeting">
      <div className="container hero-inner">
        <Fade bottom duration={900} distance="24px">
          <div className="hero-text">
            <p className="hero-eyebrow">
              {greeting.role} · {contactPageData.addressSection.subtitle}
            </p>
            <h1 className="hero-name">{greeting.title}</h1>
            <p className="hero-intro">{greeting.subTitle}</p>
            <div className="btn-row">
              <Link to="/projects" className="btn btn-primary">
                {t("home.viewProjects")}
              </Link>
              <Link to="/resume" className="btn btn-secondary">
                {t("home.viewResume")}
              </Link>
            </div>
            <div className="hero-social">
              {socialMediaLinks.map((media) => (
                <a
                  key={media.name}
                  href={media.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={media.name}
                >
                  <i className={`fab ${media.fontAwesomeIcon}`}></i>
                </a>
              ))}
            </div>
          </div>
        </Fade>
        <Fade bottom duration={900} distance="24px" delay={150}>
          <div className="hero-photo-wrap">
            <div className="hero-photo-backdrop" />
            <img className="hero-photo" src={heroPhoto} alt={greeting.title} />
          </div>
        </Fade>
      </div>
      <div className="container">
        <div className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <span className="hero-stat-value">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
