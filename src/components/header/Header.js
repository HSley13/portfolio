import React, { Component } from "react";
import "./Header.css";
import { NavLink, Link } from "react-router-dom";
import { settings } from "../../settings.js";
import { LocaleContext } from "../../i18n/LocaleContext";
import SeoHeader from "../seoHeader/SeoHeader";

const NAV_ITEMS = [
  { to: "/home", key: "nav.about" },
  { to: "/projects", key: "nav.projects" },
  { to: "/achievements", key: "nav.achievements" },
  { to: "/education", key: "nav.education" },
  { to: "/contact", key: "nav.contact" },
];

class Header extends Component {
  static contextType = LocaleContext;

  render() {
    const link = settings.isSplash ? "/splash" : "/home";
    const { greeting } = this.context.portfolio;
    const { t, locale, setLocale, locales } = this.context;
    return (
      <div className="header-wrap">
        <SeoHeader />
        <header className="header">
          <NavLink to={link} tag={Link} className="logo">
            <span>&lt;</span>
            <span className="logo-name">{greeting.logo_name}</span>
            <span>/&gt;</span>
          </NavLink>
          <input className="menu-btn" type="checkbox" id="menu-btn" />
          <label className="menu-icon" htmlFor="menu-btn">
            <span className="navicon"></span>
          </label>
          <ul className="menu">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  tag={Link}
                  className="nav-link"
                  activeClassName="nav-link-active"
                >
                  {t(item.key)}
                </NavLink>
              </li>
            ))}
            <li className="nav-resume">
              <NavLink to="/resume" tag={Link} className="btn btn-primary">
                {t("nav.resume")}
              </NavLink>
            </li>
            <li className="lang-switcher">
              {locales.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  className={`lang-switcher-btn${
                    l.code === locale ? " lang-switcher-btn-active" : ""
                  }`}
                  aria-pressed={l.code === locale}
                  onClick={() => setLocale(l.code)}
                >
                  {l.label}
                </button>
              ))}
            </li>
          </ul>
        </header>
      </div>
    );
  }
}
export default Header;
