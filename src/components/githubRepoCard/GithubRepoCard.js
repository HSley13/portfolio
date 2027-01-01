import React from "react";
import { useHistory } from "react-router-dom";
import ProjectLanguages from "../../components/projectLanguages/ProjectLanguages";
import { projectImageUrl } from "../../projectImages";
import "./GithubRepoCard.css";
import { Fade } from "react-reveal";

export default function GithubRepoCard({ repo }) {
  const history = useHistory();
  const open = () => history.push(`/projects/${repo.id}`);

  return (
    <Fade bottom duration={800} distance="24px">
      <div
        className="card card-hover repo-card"
        role="link"
        tabIndex={0}
        onClick={open}
        onKeyDown={(e) => e.key === "Enter" && open()}
      >
        {repo.images && repo.images.length > 0 && (
          <div className="repo-cover">
            <img
              src={projectImageUrl(repo.images[0].src)}
              alt={repo.images[0].caption}
              loading="lazy"
            />
          </div>
        )}
        <div className="repo-body">
          <h3 className="repo-name">{repo.name}</h3>
          <p className="repo-description">{repo.description}</p>
          <div className="repo-details">
            <span className="repo-year">{repo.createdAt.slice(0, 4)}</span>
            <ProjectLanguages
              className="repo-languages"
              logos={repo.languages}
            />
          </div>
        </div>
      </div>
    </Fade>
  );
}
