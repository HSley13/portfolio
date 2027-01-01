import React from "react";
import "./Footer.css";
import { useLocale } from "../../i18n/LocaleContext";

export default function Footer() {
  const { portfolio, t } = useLocale();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-text">
          {t("footer.copyright", { year, name: portfolio.greeting.title })}
        </p>
        <div className="footer-links">
          {portfolio.socialMediaLinks.map((media) => (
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
    </footer>
  );
}
