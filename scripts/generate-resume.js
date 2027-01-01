#!/usr/bin/env node
// Regenerates src/assets/docs/Sley_Hortes_Resume.pdf from the English
// locale's data (src/i18n/portfolioData/en.js and
// src/i18n/projectsData/en.json), so the downloadable resume never drifts
// out of sync with the site's English content. The resume itself is not
// localized yet — it's always generated in English regardless of which
// language the visitor is browsing the site in. Runs automatically before
// `npm start` / `npm run build` (see package.json's prestart/prebuild
// hooks) and in CI on every push.
//
// Requires esbuild-register because the source files are ES modules
// (`export default ...`) and this script runs as plain CommonJS Node, not
// through CRA's webpack/babel pipeline.
require("esbuild-register");

const path = require("path");
const fs = require("fs");
const React = require("react");
const {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
  renderToBuffer,
} = require("@react-pdf/renderer");

const e = React.createElement;

const {
  greeting,
  socialMediaLinks,
  degrees,
  experience,
  skills,
  spokenLanguages,
  contactPageData,
  seo,
} = require(path.join(
  __dirname,
  "..",
  "src",
  "i18n",
  "portfolioData",
  "en.js"
)).default;
const projects = require(path.join(
  __dirname,
  "..",
  "src",
  "i18n",
  "projectsData",
  "en.json"
));

const OUTPUT_PATH = path.join(
  __dirname,
  "..",
  "src",
  "assets",
  "docs",
  "Sley_Hortes_Resume.pdf"
);

const email =
  socialMediaLinks
    .find((m) => m.link.startsWith("mailto:"))
    ?.link.replace("mailto:", "") ?? "";
const githubLink =
  socialMediaLinks.find((m) => m.name === "Github")?.link ??
  greeting.githubProfile;
const phone = contactPageData.phoneSection?.subtitle ?? "";
const location = contactPageData.addressSection?.subtitle ?? "";
const portfolioUrl = seo?.og?.url ?? greeting.portfolio_repository;

// The resume must stay on a single page. Every font size and vertical gap
// below is multiplied by a scale factor; the document is rendered at
// SCALES[0] first and shrunk step by step until it fits on one page. If it
// still overflows at the smallest scale, generation fails so the overflow
// is caught in CI instead of shipping a two-page resume.
const SCALES = [1, 0.97, 0.94, 0.91, 0.88];

const BASE_STYLES = {
  page: {
    paddingTop: 26,
    paddingBottom: 26,
    paddingHorizontal: 36,
    fontSize: 9.5,
    fontFamily: "Helvetica",
    color: "#1a1a1a",
  },
  name: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    textAlign: "center",
  },
  role: {
    fontSize: 10.5,
    textAlign: "center",
    marginTop: 1,
  },
  contactLine: {
    fontSize: 8.5,
    textAlign: "center",
    marginTop: 3,
    color: "#333333",
  },
  sectionHeading: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    marginTop: 7,
    marginBottom: 3,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
    paddingBottom: 1,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  subHeading: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    marginTop: 4,
    color: "#333333",
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 3,
  },
  entryTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.5,
  },
  entrySubtitle: {
    fontSize: 8.5,
    fontStyle: "italic",
    color: "#333333",
  },
  entryMeta: {
    fontSize: 8,
    textAlign: "right",
    color: "#333333",
  },
  bullet: {
    fontSize: 8.5,
    marginTop: 1,
    marginLeft: 10,
    lineHeight: 1.2,
  },
  skillLine: {
    fontSize: 8.5,
    marginTop: 1,
    lineHeight: 1.2,
  },
};

const SCALED_KEYS = [
  "fontSize",
  "marginTop",
  "marginBottom",
  "paddingTop",
  "paddingBottom",
];

const scaleStyles = (scale) =>
  StyleSheet.create(
    Object.fromEntries(
      Object.entries(BASE_STYLES).map(([name, style]) => [
        name,
        Object.fromEntries(
          Object.entries(style).map(([key, value]) => [
            key,
            SCALED_KEYS.includes(key) ? value * scale : value,
          ])
        ),
      ])
    )
  );

let styles = scaleStyles(SCALES[0]);

const Bullets = ({ items }) =>
  e(
    View,
    null,
    items.map((text, i) =>
      e(Text, { key: i, style: styles.bullet }, `• ${text}`)
    )
  );

const SectionHeading = (text) =>
  e(Text, { style: styles.sectionHeading }, text);

const EducationSection = () =>
  e(
    View,
    null,
    SectionHeading("Education"),
    ...degrees.degrees.map((degree, i) =>
      e(
        View,
        { key: i },
        e(
          View,
          { style: styles.entryRow },
          e(Text, { style: styles.entryTitle }, degree.title),
          e(Text, { style: styles.entryMeta }, degree.duration)
        ),
        e(Text, { style: styles.entrySubtitle }, degree.subtitle),
        e(Bullets, { items: degree.descriptions })
      )
    )
  );

const AchievementsSection = () =>
  e(
    View,
    null,
    SectionHeading("Achievements"),
    ...experience.sections
      .filter((section) => section.experiences.length > 0)
      .map((section, sIdx) =>
        e(
          View,
          { key: sIdx },
          e(Text, { style: styles.subHeading }, section.title),
          ...section.experiences.map((exp, i) =>
            e(
              View,
              { key: i },
              e(
                View,
                { style: styles.entryRow },
                e(Text, { style: styles.entryTitle }, exp.title),
                e(
                  Text,
                  { style: styles.entryMeta },
                  `${exp.duration} · ${exp.location}`
                )
              ),
              e(Text, { style: styles.entrySubtitle }, exp.company),
              e(Bullets, { items: [exp.description] })
            )
          )
        )
      )
  );

const SkillsSection = () =>
  e(
    View,
    null,
    SectionHeading("Technical Skills"),
    ...skills.data.map((category, i) =>
      e(
        Text,
        { key: i, style: styles.skillLine },
        e(
          Text,
          { style: { fontFamily: "Helvetica-Bold" } },
          `${category.title}: `
        ),
        category.softwareSkills.map((s) => s.skillName).join(", ")
      )
    )
  );

const LanguagesSection = () =>
  e(
    View,
    null,
    SectionHeading("Languages"),
    e(
      Text,
      { style: styles.skillLine },
      spokenLanguages.languages
        .map((lang) => `${lang.name} (${lang.level})`)
        .join("  •  ")
    )
  );

const ProjectsSection = () =>
  e(
    View,
    null,
    SectionHeading("Projects"),
    ...projects.data.map((project, i) =>
      e(
        View,
        { key: i, style: { marginTop: 4 } },
        e(
          View,
          { style: styles.entryRow },
          e(Text, { style: styles.entryTitle }, project.name),
          e(
            Link,
            { src: project.url, style: styles.entryMeta },
            project.url.replace("https://", "")
          )
        ),
        e(Bullets, { items: [project.description] })
      )
    )
  );

const ResumeDocument = () =>
  e(
    Document,
    null,
    e(
      Page,
      { size: "A4", style: styles.page },
      e(Text, { style: styles.name }, greeting.title),
      e(Text, { style: styles.role }, greeting.role),
      e(
        Text,
        { style: styles.contactLine },
        [email, phone, location].filter(Boolean).join("  •  ")
      ),
      e(
        Text,
        { style: styles.contactLine },
        [
          portfolioUrl.replace(/^https?:\/\//, "").replace(/\/$/, ""),
          githubLink.replace(/^https?:\/\//, ""),
        ]
          .filter(Boolean)
          .join("  •  ")
      ),
      e(EducationSection),
      e(AchievementsSection),
      e(SkillsSection),
      e(LanguagesSection),
      e(ProjectsSection)
    )
  );

const countPages = (pdf) =>
  (pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g) || []).length;

const generate = async () => {
  for (const scale of SCALES) {
    styles = scaleStyles(scale);
    const pdf = await renderToBuffer(e(ResumeDocument));
    if (countPages(pdf) === 1) {
      fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
      fs.writeFileSync(OUTPUT_PATH, pdf);
      return scale;
    }
  }
  throw new Error(
    `content does not fit on one page even at ${
      SCALES[SCALES.length - 1] * 100
    }% scale; shorten the resume content`
  );
};

generate()
  .then((scale) => {
    console.log(
      `Resume generated: ${path.relative(process.cwd(), OUTPUT_PATH)} ` +
        `(1 page, ${Math.round(scale * 100)}% scale)`
    );
  })
  .catch((err) => {
    console.error("Failed to generate resume PDF:", err);
    process.exit(1);
  });
