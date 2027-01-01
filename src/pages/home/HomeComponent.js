import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/header/Header";
import Greeting from "../../containers/greeting/Greeting";
import Skills from "../../containers/skills/Skills";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import { useLocale } from "../../i18n/LocaleContext";
import "./Home.css";

const FEATURED_COUNT = 3;

export default function Home(props) {
  const { projects, t } = useLocale();
  return (
    <div className="page">
      <Header theme={props.theme} />
      <Greeting theme={props.theme} />
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-eyebrow">{t("home.featuredEyebrow")}</p>
              <h2 className="section-title">{t("home.featuredTitle")}</h2>
            </div>
            <Link to="/projects" className="section-link">
              {t("home.allProjects")} →
            </Link>
          </div>
          <div className="grid-3">
            {projects.data.slice(0, FEATURED_COUNT).map((repo) => (
              <GithubRepoCard key={repo.id} repo={repo} theme={props.theme} />
            ))}
          </div>
        </div>
      </section>
      <Skills theme={props.theme} />
      <section className="section">
        <div className="container">
          <div className="home-cta">
            <div>
              <h2 className="home-cta-title">{t("home.ctaTitle")}</h2>
              <p className="home-cta-text">{t("home.ctaText")}</p>
            </div>
            <Link to="/contact" className="btn btn-primary home-cta-btn">
              {t("home.ctaButton")}
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
