import { useRef, useState } from "react";
import "./App.css";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" />
      <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10l-7-7Z" />
      <path d="M13 3v7h7M8 15h8M8 18h6" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 16V4m0 0L7 9m5-5 5 5" />
      <path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

function formatFileSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getSkillName(skill) {
  if (typeof skill === "string") return skill;
  return typeof skill?.name === "string" ? skill.name : "";
}

function getTextList(value) {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => (typeof item === "string" ? item : getSkillName(item)))
    .filter(Boolean);
}

function displayValue(value, fallback) {
  return typeof value === "string" || typeof value === "number"
    ? value
    : fallback;
}

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [analysisError, setAnalysisError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const fileInputRef = useRef(null);

  function selectResume(file) {
    if (!file) return;

    const hasPdfExtension = file.name.toLowerCase().endsWith(".pdf");
    const hasPdfType = file.type === "application/pdf";

    if (!hasPdfExtension || (file.type && !hasPdfType)) {
      setResume(null);
      setAnalysisResult(null);
      setUploadError("Please choose a PDF file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setResume(null);
      setAnalysisResult(null);
      setUploadError("Your PDF must be 5 MB or smaller.");
      return;
    }

    setResume(file);
    setAnalysisResult(null);
    setUploadError("");
    setAnalysisError("");
  }

  function handleFileChange(event) {
    selectResume(event.target.files[0]);
    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    selectResume(event.dataTransfer.files[0]);
  }

  function removeResume() {
    setResume(null);
    setAnalysisResult(null);
    setUploadError("");
    setAnalysisError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!resume || !jobDescription.trim() || isAnalyzing) return;

    setAnalysisError("");
    setAnalysisResult(null);
    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("jobDescription", jobDescription);

      const response = await fetch(
        "http://localhost:5000/api/resume/analyze",
        {
          method: "POST",
          body: formData,
        },
      );

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned a response that was not valid JSON.");
      }

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || "Resume analysis failed.",
        );
      }

      if (!data?.analysis || typeof data.analysis !== "object") {
        throw new Error("The server response did not include analysis results.");
      }

      setAnalysisResult(data.analysis);
    } catch (error) {
      console.error("Analysis error:", error);
      setAnalysisError(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server.",
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  const skillAnalysis = analysisResult?.skillAnalysis ?? {};
  const matchedSkills = Array.isArray(skillAnalysis.matchedSkills)
    ? skillAnalysis.matchedSkills
    : [];
  const missingRequiredSkills = Array.isArray(skillAnalysis.missingRequiredSkills)
    ? skillAnalysis.missingRequiredSkills
    : [];
  const missingPreferredSkills = Array.isArray(skillAnalysis.missingPreferredSkills)
    ? skillAnalysis.missingPreferredSkills
    : [];
  const resumeSkills = getTextList(analysisResult?.resumeSkills);
  const matchedSkillCount = Number.isFinite(skillAnalysis.totalMatchedSkills)
    ? skillAnalysis.totalMatchedSkills
    : matchedSkills.length;
  const missingSkillCount = Number.isFinite(skillAnalysis.totalMissingSkills)
    ? skillAnalysis.totalMissingSkills
    : missingRequiredSkills.length + missingPreferredSkills.length;
  const experience = analysisResult?.experience ?? {};
  const education = analysisResult?.education ?? {};
  const resumeEducation = getTextList(education.resumeEducation);
  const requiredEducation = getTextList(education.requiredEducation);
  const suggestions = getTextList(analysisResult?.suggestions);

  const canAnalyze = Boolean(resume && jobDescription.trim()) && !isAnalyzing;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="ResumeIQ home">
          <span className="brand-mark">
            <SparkleIcon />
          </span>
          <span>Resume<span className="brand-accent">IQ</span></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-link" href="#analyzer">Resume analyzer</a>
          <span className="nav-divider" aria-hidden="true" />
          <span className="nav-note"><span className="status-dot" /> Your next role starts here</span>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="eyebrow"><SparkleIcon /> YOUR CAREER, IN FOCUS</div>
          <h1 id="hero-heading">Build a Stronger<br className="desktop-break" /> Resume with <span>AI</span></h1>
          <p className="hero-copy">
            See how your experience lines up with the role. Get ready to put your best application forward.
          </p>
        </section>

        <section className="analyzer-card" id="analyzer" aria-labelledby="analyzer-heading">
          <div className="card-heading">
            <div className="step-badge">01</div>
            <div>
              <p className="section-kicker">LET&apos;S GET STARTED</p>
              <h2 id="analyzer-heading">Add your details</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <div className="field-heading">
                <label htmlFor="resume-upload">Your resume</label>
                <span className="field-hint">PDF only · Up to 5 MB</span>
              </div>
              <input
                ref={fileInputRef}
                className="visually-hidden"
                id="resume-upload"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                aria-describedby={uploadError ? "upload-error" : "upload-help"}
              />
              {resume ? (
                <div className="selected-file">
                  <span className="file-icon"><FileIcon /></span>
                  <span className="file-details">
                    <span className="file-name">{resume.name}</span>
                    <span className="file-size">{formatFileSize(resume.size)} · Ready to upload</span>
                  </span>
                  <button
                    className="remove-file"
                    type="button"
                    onClick={removeResume}
                    aria-label={`Remove ${resume.name}`}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div
                  className={`upload-zone${isDragging ? " is-dragging" : ""}`}
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label="Choose a PDF resume or drop it here"
                >
                  <span className="upload-icon"><UploadIcon /></span>
                  <span className="upload-title">Drop your resume here</span>
                  <span className="upload-subtitle">or <span className="browse-link">browse files</span> from your device</span>
                  <span className="upload-format" id="upload-help">PDF format · Maximum file size 5 MB</span>
                </div>
              )}
              {uploadError && <p className="form-error" id="upload-error" role="alert">{uploadError}</p>}
            </div>

            <div className="form-section description-section">
              <div className="field-heading">
                <label htmlFor="job-description">Job description</label>
                <span className="field-hint">Paste the full description for a better comparison</span>
              </div>
              <textarea
                id="job-description"
                value={jobDescription}
                onChange={(event) => {
                  setJobDescription(event.target.value);
                  setAnalysisError("");
                  setAnalysisResult(null);
                }}
                placeholder="Paste the job description here — include the responsibilities, requirements, and skills..."
                rows={7}
              />
              <div className="textarea-footer">
                <span>Include the role requirements and skills</span>
                <span>{jobDescription.length} characters</span>
              </div>
            </div>

            <div className="submit-area">
              <button className="analyze-button" type="submit" disabled={!canAnalyze}>
                {isAnalyzing ? (
                  <>
                    <span className="loading-spinner" aria-hidden="true" />
                    Getting things ready...
                  </>
                ) : (
                  <>
                    <SparkleIcon />
                    Analyze my resume
                    <span className="button-arrow" aria-hidden="true">→</span>
                  </>
                )}
              </button>
              <p className="privacy-note">
                Your resume is securely processed by the ResumeIQ backend for analysis.
              </p>
            </div>
          </form>

          {analysisError && (
            <div className="analysis-message" role="alert">
              <span className="message-icon">!</span>
              <p>{analysisError}</p>
            </div>
          )}

          {analysisResult && (
            <section className="results-section" aria-labelledby="results-heading">
              <div className="card-heading">
                <div className="step-badge">02</div>
                <div>
                  <p className="section-kicker">YOUR RESULTS</p>
                  <h2 id="results-heading">Resume Analysis</h2>
                </div>
              </div>

              <div className="score-card">
                <p>Resume Match Score</p>
                <h2>{displayValue(analysisResult.matchScore, "—")}%</h2>
                <p>{displayValue(analysisResult.scoreType, "ResumeIQ analysis")}</p>
              </div>

              <div className="result-stats">
                <div>
                  <h3>{matchedSkillCount}</h3>
                  <p>Matched Skills</p>
                </div>
                <div>
                  <h3>{missingSkillCount}</h3>
                  <p>Missing Skills</p>
                </div>
                <div>
                  <h3>{displayValue(skillAnalysis.requiredCoverage, "—")}%</h3>
                  <p>Required Coverage</p>
                </div>
                <div>
                  <h3>{displayValue(skillAnalysis.preferredCoverage, "—")}%</h3>
                  <p>Preferred Coverage</p>
                </div>
              </div>

              <div className="result-list">
                <h3>Skills Found in Your Resume</h3>
                {resumeSkills.length > 0 ? (
                  resumeSkills.map((skill, index) => (
                    <span className="skill-tag matched" key={`${skill}-${index}`}>
                      {skill}
                    </span>
                  ))
                ) : (
                  <p>No resume skills were included in the response.</p>
                )}
              </div>

              <div className="result-list">
                <h3>Matched Skills</h3>
                {matchedSkills.length > 0 ? (
                  matchedSkills.map((skill, index) => {
                    const name = getSkillName(skill);
                    return name ? (
                      <span className="skill-tag matched" key={`${name}-${index}`}>
                        ✓ {name}
                      </span>
                    ) : null;
                  })
                ) : (
                  <p>No matched skills were included in the response.</p>
                )}
              </div>

              <div className="result-list">
                <h3>Missing Required Skills</h3>
                {missingRequiredSkills.length > 0 ? (
                  missingRequiredSkills.map((skill, index) => {
                    const name = getSkillName(skill);
                    return name ? (
                      <span className="skill-tag missing" key={`${name}-${index}`}>
                        {name}
                      </span>
                    ) : null;
                  })
                ) : (
                  <p>No missing required skills were included in the response.</p>
                )}
              </div>

              <div className="result-list">
                <h3>Missing Preferred Skills</h3>
                {missingPreferredSkills.length > 0 ? (
                  missingPreferredSkills.map((skill, index) => {
                    const name = getSkillName(skill);
                    return name ? (
                      <span className="skill-tag preferred" key={`${name}-${index}`}>
                        {name}
                      </span>
                    ) : null;
                  })
                ) : (
                  <p>No missing preferred skills were included in the response.</p>
                )}
              </div>

              <div className="result-list">
                <h3>Experience Analysis</h3>
                <p>
                  Resume experience:{" "}
                  {displayValue(experience.resumeExperienceYears, "Not identified")}
                </p>
                <p>
                  Required experience:{" "}
                  {displayValue(experience.requiredExperienceYears, "Not specified")}
                </p>
                <p>{displayValue(experience.status, "Not identified")}</p>
              </div>

              <div className="result-list">
                <h3>Education Analysis</h3>
                <p>
                  Resume education:{" "}
                  {resumeEducation.join(", ") || "Not identified"}
                </p>
                <p>
                  Required education:{" "}
                  {requiredEducation.join(", ") || "Not specified"}
                </p>
                <p>{displayValue(education.status, "Not identified")}</p>
              </div>

              <div className="result-list">
                <h3>Suggestions to Improve</h3>
                {suggestions.length > 0 ? (
                  <ul>
                    {suggestions.map((suggestion, index) => (
                      <li key={`${suggestion}-${index}`}>{suggestion}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No suggestions were included in the response.</p>
                )}
              </div>
            </section>
          )}

        </section>

        <p className="page-footnote"><span>✦</span> Thoughtful tools for your next big step.</p>
      </main>
    </div>
  );
}

export default App;
