import React from "react";
import "./Skills.css";
import { Fade } from "react-reveal";
import { useLocale } from "../../i18n/LocaleContext";

export default function Skills() {
  const { portfolio, t } = useLocale();
  const { skills } = portfolio;
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-eyebrow">{t("home.skillsEyebrow")}</p>
            <h2 className="section-title">{t("home.skillsTitle")}</h2>
          </div>
        </div>
        <div className="grid-3">
          {skills.data.map((group, i) => (
            <Fade key={group.title} bottom duration={800} delay={i * 100}>
              <div className="card skill-card">
                <h3 className="skill-card-title">{group.title}</h3>
                <ul className="skill-card-points">
                  {group.skills.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="skill-card-tools">
                  {group.softwareSkills.map((tool) => (
                    <span key={tool.skillName} className="skill-tool">
                      <span
                        className="iconify"
                        data-icon={tool.fontAwesomeClassname}
                        data-inline="false"
                        style={{ color: tool.style && tool.style.color }}
                      ></span>
                      {tool.skillName}
                    </span>
                  ))}
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
