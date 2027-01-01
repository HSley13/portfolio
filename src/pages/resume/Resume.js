import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { Fade } from "react-reveal";
import "./Resume.css";
import resumeEnPdf from "../../assets/docs/Sley_Hortes_Resume.pdf";
import resumeZhPdf from "../../assets/docs/Sley_Hortes_Resume_zh-TW.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import Button from "../../components/button/Button";
import TopButton from "../../components/topButton/TopButton";
import { LocaleContext } from "../../i18n/LocaleContext";

// Labels are in their own language so each is readable whatever the site
// language is. Spanish visitors get the English version.
const RESUME_VERSIONS = [
  { code: "en", label: "English", file: resumeEnPdf },
  { code: "zh-TW", label: "中文", file: resumeZhPdf },
];

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default class ResumePage extends Component {
  static contextType = LocaleContext;

  constructor(props) {
    super(props);
    this.state = {
      pageWidth: null,
      numPages: null,
      currentPage: 1,
      isLoading: true,
      error: null,
      chosenVersion: null,
    };
  }

  componentDidMount() {
    this.setPageWidth();
    window.addEventListener("resize", this.setPageWidth);
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.setPageWidth);
  }

  setPageWidth = () => {
    const width = window.innerWidth;
    let pageWidth;

    if (width > 1200) {
      pageWidth = 930;
    } else if (width > 768) {
      pageWidth = 700;
    } else {
      pageWidth = width * 0.9;
    }

    this.setState({ pageWidth });
  };

  onDocumentLoadSuccess = ({ numPages }) => {
    this.setState({
      numPages,
      isLoading: false,
      error: null,
    });
  };

  onDocumentLoadError = (error) => {
    console.error("Error loading PDF:", error);
    this.setState({
      error: this.context.t("resume.failedToLoad"),
      isLoading: false,
    });
  };

  // Follows the site language until the visitor picks a version explicitly.
  currentVersion() {
    const code =
      this.state.chosenVersion ||
      (this.context.locale === "zh-TW" ? "zh-TW" : "en");
    return RESUME_VERSIONS.find((v) => v.code === code);
  }

  selectVersion = (code) => {
    this.setState({
      chosenVersion: code,
      currentPage: 1,
      isLoading: true,
      error: null,
    });
  };

  goToPreviousPage = () => {
    this.setState((prevState) => ({
      currentPage: Math.max(prevState.currentPage - 1, 1),
    }));
  };

  goToNextPage = () => {
    this.setState((prevState) => ({
      currentPage: Math.min(prevState.currentPage + 1, prevState.numPages),
    }));
  };

  render() {
    const theme = this.props.theme;
    const { pageWidth, numPages, currentPage, isLoading, error } = this.state;
    const { t } = this.context;
    const version = this.currentVersion();

    return (
      <div className="page resume-main">
        <Header theme={theme} />
        <div className="resume-view">
          <Fade bottom duration={2000} distance="40px">
            <div>
              {/* Language Switch + Download Button */}
              <div className="download-btn">
                <div
                  className="resume-version-switch"
                  role="group"
                  aria-label={t("resume.version")}
                >
                  {RESUME_VERSIONS.map((v) => (
                    <button
                      key={v.code}
                      type="button"
                      className={
                        "resume-version-btn" +
                        (v.code === version.code
                          ? " resume-version-btn-active"
                          : "")
                      }
                      aria-pressed={v.code === version.code}
                      onClick={() => this.selectVersion(v.code)}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
                <Button
                  text={t("resume.downloadResume")}
                  newTab={true}
                  href={version.file}
                  theme={theme}
                />
              </div>

              {/* Loading State */}
              {isLoading && !error && (
                <div className="resume-loading">
                  <div className="loading-spinner"></div>
                  <p>{t("resume.loading")}</p>
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="resume-error">
                  <svg
                    className="error-icon"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    width="48"
                    height="48"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p>{error}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="retry-btn"
                    aria-label="Reload resume"
                  >
                    {t("resume.tryAgain")}
                  </button>
                </div>
              )}

              {/* PDF Document */}
              {!error && (
                <div className="resume-page">
                  <Document
                    file={version.file}
                    onLoadSuccess={this.onDocumentLoadSuccess}
                    onLoadError={this.onDocumentLoadError}
                    loading={
                      <div className="resume-loading">
                        <div className="loading-spinner"></div>
                        <p>{t("resume.loading")}</p>
                      </div>
                    }
                  >
                    {pageWidth && (
                      <Page
                        pageNumber={currentPage}
                        width={pageWidth}
                        loading={
                          <div className="page-loading">
                            <div className="loading-spinner"></div>
                          </div>
                        }
                      />
                    )}
                  </Document>

                  {/* Pagination Controls */}
                  {numPages && numPages > 1 && (
                    <div className="pagination-controls">
                      <button
                        onClick={this.goToPreviousPage}
                        disabled={currentPage === 1}
                        className="pagination-btn"
                        aria-label="Previous page"
                      >
                        {t("resume.previous")}
                      </button>
                      <span className="page-info" aria-live="polite">
                        {t("resume.pageOf", {
                          current: currentPage,
                          total: numPages,
                        })}
                      </span>
                      <button
                        onClick={this.goToNextPage}
                        disabled={currentPage === numPages}
                        className="pagination-btn"
                        aria-label="Next page"
                      >
                        {t("resume.next")}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Fade>
        </div>
        <Footer theme={theme} onToggle={this.props.onToggle} />
        <TopButton theme={theme} />
      </div>
    );
  }
}
