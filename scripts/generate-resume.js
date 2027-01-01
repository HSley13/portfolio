#!/usr/bin/env node
// Regenerates the downloadable resume PDFs in src/assets/docs/ from the
// site's locale data (src/i18n/portfolioData/<locale>.js and
// src/i18n/projectsData/<locale>.json), so the resumes never drift out of
// sync with the site's content. One PDF is built per entry in RESUMES:
// English and Traditional Chinese. Runs automatically before `npm start` /
// `npm run build` (see package.json's prestart/prebuild hooks) and in CI on
// every push.
//
// Requires esbuild-register because the source files are ES modules
// (`export default ...`) and this script runs as plain CommonJS Node, not
// through CRA's webpack/babel pipeline.
require("esbuild-register");

const path = require("path");
const fs = require("fs");
const React = require("react");
const fontkit = require("fontkit");
const {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
  Font,
  renderToBuffer,
} = require("@react-pdf/renderer");

const e = React.createElement;

const ROOT = path.join(__dirname, "..");
const DOCS_DIR = path.join(ROOT, "src", "assets", "docs");
const FONTS_DIR = path.join(__dirname, "fonts");

// Helvetica ships with every PDF reader but has no CJK glyphs, so the
// Chinese resume embeds Noto Sans TC (subset to common Traditional Chinese
// by scripts/fonts/subset-fonts.py).
Font.register({
  family: "NotoSansTC",
  src: path.join(FONTS_DIR, "NotoSansTC-Regular.ttf"),
});
Font.register({
  family: "NotoSansTC-Bold",
  src: path.join(FONTS_DIR, "NotoSansTC-Bold.ttf"),
});

// react-pdf only wraps lines at spaces, and Chinese has none. Splitting any
// word containing CJK into single characters lets lines break between them;
// the empty strings stop react-pdf from inserting a hyphen at those breaks.
// Closing punctuation stays glued to the character before it and opening
// brackets to the one after, so no line starts with 「，」 or ends with 「（」.
const CJK = /[　-鿿＀-￯]/;
const NO_LINE_START = new Set(Array.from("，。、；：！？）」』〉》】,.;:!?)"));
const NO_LINE_END = new Set(Array.from("（「『〈《【("));
const splitCjk = (word) =>
  Array.from(word).reduce((parts, char) => {
    const last = parts[parts.length - 1];
    if (
      last !== undefined &&
      (NO_LINE_START.has(char) || NO_LINE_END.has(last[last.length - 1]))
    ) {
      parts[parts.length - 1] = last + char;
    } else {
      parts.push(char);
    }
    return parts;
  }, []);
Font.registerHyphenationCallback((word) =>
  CJK.test(word) ? splitCjk(word).flatMap((part) => [part, ""]) : [word]
);

const RESUMES = [
  {
    locale: "en",
    output: "Sley_Hortes_Resume.pdf",
    fonts: { regular: "Helvetica", bold: "Helvetica-Bold", italic: true },
    labels: {
      education: "Education",
      achievements: "Achievements",
      skills: "Technical Skills",
      languages: "Languages",
      projects: "Projects",
      language: (lang) => `${lang.name} (${lang.level})`,
      labelSeparator: ": ",
    },
  },
  {
    locale: "zh-TW",
    output: "Sley_Hortes_Resume_zh-TW.pdf",
    fonts: { regular: "NotoSansTC", bold: "NotoSansTC-Bold", italic: false },
    fontFile: path.join(FONTS_DIR, "NotoSansTC-Regular.ttf"),
    labels: {
      education: "學歷",
      achievements: "成就",
      skills: "技術能力",
      languages: "語言能力",
      projects: "專案",
      language: (lang) => `${lang.name}（${lang.level}）`,
      labelSeparator: "：",
    },
  },
];

// Each resume must stay on a single page. Every font size and vertical gap
// below is multiplied by a scale factor; the document is rendered at
// SCALES[0] first and shrunk step by step until it fits on one page. If it
// still overflows at the smallest scale, generation fails so the overflow
// is caught in CI instead of shipping a two-page resume.
const SCALES = [1, 0.97, 0.94, 0.91, 0.88];

const baseStyles = (fonts) => ({
  page: {
    paddingTop: 26,
    paddingBottom: 26,
    paddingHorizontal: 36,
    fontSize: 9.5,
    fontFamily: fonts.regular,
    color: "#1a1a1a",
  },
  name: {
    fontSize: 18,
    fontFamily: fonts.bold,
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
    fontFamily: fonts.bold,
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
    fontFamily: fonts.bold,
    marginTop: 4,
    color: "#333333",
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 3,
  },
  entryTitle: {
    fontFamily: fonts.bold,
    fontSize: 9.5,
  },
  entrySubtitle: {
    fontSize: 8.5,
    ...(fonts.italic ? { fontStyle: "italic" } : {}),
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
});

const SCALED_KEYS = [
  "fontSize",
  "marginTop",
  "marginBottom",
  "paddingTop",
  "paddingBottom",
];

const scaleStyles = (base, scale) =>
  StyleSheet.create(
    Object.fromEntries(
      Object.entries(base).map(([name, style]) => [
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

const loadLocale = (locale) => ({
  portfolio: require(path.join(ROOT, "src", "i18n", "portfolioData", locale))
    .default,
  projects: require(path.join(
    ROOT,
    "src",
    "i18n",
    "projectsData",
    `${locale}.json`
  )),
});

const buildDocument = ({ portfolio, projects }, labels, styles) => {
  const {
    greeting,
    socialMediaLinks,
    degrees,
    experience,
    skills,
    spokenLanguages,
    contactPageData,
    seo,
  } = portfolio;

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
      SectionHeading(labels.education),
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
      SectionHeading(labels.achievements),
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
      SectionHeading(labels.skills),
      ...skills.data.map((category, i) =>
        e(
          Text,
          { key: i, style: styles.skillLine },
          e(
            Text,
            { style: { fontFamily: styles.entryTitle.fontFamily } },
            `${category.title}${labels.labelSeparator}`
          ),
          category.softwareSkills.map((s) => s.skillName).join(", ")
        )
      )
    );

  const LanguagesSection = () =>
    e(
      View,
      null,
      SectionHeading(labels.languages),
      e(
        Text,
        { style: styles.skillLine },
        spokenLanguages.languages.map(labels.language).join("  •  ")
      )
    );

  const ProjectsSection = () =>
    e(
      View,
      null,
      SectionHeading(labels.projects),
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

  return e(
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
};

// The embedded Chinese font is a subset, so a character outside it would
// silently render as a blank box. Fail instead, naming the characters.
const assertFontCoverage = (fontFile, data) => {
  const font = fontkit.openSync(fontFile);
  const text = JSON.stringify(data);
  const missing = [...new Set(Array.from(text))].filter(
    (char) => char.trim() && !font.hasGlyphForCodePoint(char.codePointAt(0))
  );
  if (missing.length > 0) {
    throw new Error(
      `${path.basename(fontFile)} has no glyph for: ${missing.join(" ")}; ` +
        "add them with scripts/fonts/subset-fonts.py"
    );
  }
};

const countPages = (pdf) =>
  (pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g) || []).length;

const generate = async (resume) => {
  const data = loadLocale(resume.locale);
  if (resume.fontFile) assertFontCoverage(resume.fontFile, data);
  const base = baseStyles(resume.fonts);
  for (const scale of SCALES) {
    const styles = scaleStyles(base, scale);
    const pdf = await renderToBuffer(
      buildDocument(data, resume.labels, styles)
    );
    if (countPages(pdf) === 1) {
      const outputPath = path.join(DOCS_DIR, resume.output);
      fs.mkdirSync(DOCS_DIR, { recursive: true });
      fs.writeFileSync(outputPath, pdf);
      return { outputPath, scale };
    }
  }
  throw new Error(
    `${resume.locale} content does not fit on one page even at ${
      SCALES[SCALES.length - 1] * 100
    }% scale; shorten the resume content`
  );
};

(async () => {
  for (const resume of RESUMES) {
    const { outputPath, scale } = await generate(resume);
    console.log(
      `Resume generated: ${path.relative(process.cwd(), outputPath)} ` +
        `(1 page, ${Math.round(scale * 100)}% scale)`
    );
  }
})().catch((err) => {
  console.error("Failed to generate resume PDF:", err);
  process.exit(1);
});
