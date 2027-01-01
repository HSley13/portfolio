import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/pageHeader/PageHeader";
import TopButton from "../../components/topButton/TopButton";
import { useLocale } from "../../i18n/LocaleContext";
import "./ContactComponent.css";

export default function Contact(props) {
  const { portfolio, t } = useLocale();
  const { contactPageData, socialMediaLinks, greeting } = portfolio;
  const { contactSection, addressSection, phoneSection } = contactPageData;
  const email = socialMediaLinks.find((m) => m.link.startsWith("mailto:"));

  const methods = [
    email && {
      icon: "fas fa-envelope",
      label: t("contact.email"),
      value: email.link.replace("mailto:", ""),
      href: email.link,
    },
    {
      icon: "fas fa-phone",
      label: phoneSection.title,
      value: phoneSection.subtitle,
      href: `tel:${phoneSection.subtitle.replace(/\s+/g, "")}`,
    },
    {
      icon: "fab fa-github",
      label: "GitHub",
      value: greeting.githubProfile.replace("https://", ""),
      href: greeting.githubProfile,
      external: true,
    },
    {
      icon: "fas fa-map-marker-alt",
      label: t("contact.location"),
      value: addressSection.subtitle,
    },
  ].filter(Boolean);

  return (
    <div className="page">
      <Header theme={props.theme} />
      <PageHeader
        eyebrow={t("contact.eyebrow")}
        title={contactSection.title}
        description={contactSection.description}
      />
      <section className="section">
        <div className="container contact-layout">
          <div className="grid-2">
            {methods.map((m) => {
              const body = (
                <>
                  <span className="contact-icon">
                    <i className={m.icon}></i>
                  </span>
                  <span className="contact-text">
                    <span className="contact-label">{m.label}</span>
                    <span className="contact-value">{m.value}</span>
                  </span>
                </>
              );
              return m.href ? (
                <a
                  key={m.label}
                  className="card card-hover contact-card"
                  href={m.href}
                  target={m.external ? "_blank" : undefined}
                  rel={m.external ? "noopener noreferrer" : undefined}
                >
                  {body}
                </a>
              ) : (
                <div key={m.label} className="card contact-card">
                  {body}
                </div>
              );
            })}
          </div>
          <div className="card contact-resume">
            <img
              className="contact-photo"
              src={require(`../../assets/images/${contactSection.profile_image_path}`)}
              alt={greeting.title}
            />
            <h2 className="contact-resume-title">{t("contact.resumeTitle")}</h2>
            <p className="muted contact-resume-text">
              {t("contact.resumeText")}
            </p>
            <Link to="/resume" className="btn btn-primary">
              {t("contact.seeMyResume")}
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
