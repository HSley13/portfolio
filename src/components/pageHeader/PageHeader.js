import React from "react";
import { Fade } from "react-reveal";
import "./PageHeader.css";

// Consistent title block at the top of every inner page.
export default function PageHeader({ eyebrow, title, description }) {
  return (
    <div className="page-header">
      <div className="container">
        <Fade bottom duration={800} distance="20px">
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          <h1 className="page-header-title">{title}</h1>
          {description && (
            <p className="page-header-description">{description}</p>
          )}
        </Fade>
      </div>
    </div>
  );
}
