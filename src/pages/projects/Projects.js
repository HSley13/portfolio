import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/pageHeader/PageHeader";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import PublicationCard from "../../components/publicationsCard/PublicationCard";
import TopButton from "../../components/topButton/TopButton";
import { LocaleContext } from "../../i18n/LocaleContext";
import "./Projects.css";

class Projects extends Component {
  static contextType = LocaleContext;

  render() {
    const theme = this.props.theme;
    const {
      greeting,
      projectsHeader,
      publicationsHeader,
      publications,
    } = this.context.portfolio;
    const { projects, t } = this.context;
    return (
      <div className="page">
        <Header theme={theme} />
        <PageHeader
          eyebrow={t("projects.eyebrow")}
          title={projectsHeader.title}
          description={projectsHeader.description}
        />
        <section className="section">
          <div className="container">
            <div className="grid-3">
              {projects.data.map((repo) => (
                <GithubRepoCard key={repo.id} repo={repo} theme={theme} />
              ))}
            </div>
            <div className="btn-row projects-more">
              <a
                className="btn btn-secondary"
                href={greeting.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-github"></i>
                {t("projects.moreProjects")}
              </a>
            </div>
          </div>
        </section>

        {publications.data.length > 0 ? (
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div>
                  <h2 className="section-title">{publicationsHeader.title}</h2>
                  <p className="muted">{publicationsHeader.description}</p>
                </div>
              </div>
              <div className="grid-3">
                {publications.data.map((pub) => (
                  <PublicationCard key={pub.id} pub={pub} theme={theme} />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <Footer theme={theme} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default Projects;
