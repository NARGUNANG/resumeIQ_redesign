
/*
 * ResumeIQ - Multi-Industry Resume Analyzer
 *
 * Features:
 * 1. Multi-industry skill recognition
 * 2. Skill aliases and safer phrase matching
 * 3. Resume section and skill evidence detection
 * 4. Required/preferred job skill classification
 * 5. Weighted skill match score
 * 6. Basic experience analysis
 * 7. Basic education analysis
 * 8. Actionable suggestions
 */

// --------------------------------------------------
// 1. MULTI-INDUSTRY SKILL DATABASE
// --------------------------------------------------

const skillCategories = {
    programming: [
        { name: "C", aliases: ["C programming", "C language"] },
        { name: "C++", aliases: ["CPP", "C plus plus"] },
        { name: "Java", aliases: ["Java programming"] },
        { name: "Python", aliases: ["Python programming"] },
        { name: "JavaScript", aliases: ["JS", "ECMAScript"] },
        { name: "TypeScript", aliases: ["TS"] },
        { name: "C#", aliases: ["C sharp"] },
        { name: "PHP", aliases: [] },
        { name: "Ruby", aliases: [] },
        { name: "Go", aliases: ["Golang", "Go programming"] },
        { name: "Rust", aliases: [] },
        { name: "Kotlin", aliases: [] },
        { name: "Swift", aliases: [] },
        { name: "R", aliases: ["R programming", "R language"] },
        { name: "MATLAB", aliases: [] },
        { name: "Embedded C", aliases: ["Embedded C programming"] }
    ],

    webDevelopment: [
        { name: "HTML", aliases: ["HTML5"] },
        { name: "CSS", aliases: ["CSS3"] },
        { name: "React", aliases: ["React.js", "ReactJS"] },
        { name: "Angular", aliases: ["AngularJS"] },
        { name: "Vue.js", aliases: ["Vue", "VueJS"] },
        { name: "Node.js", aliases: ["NodeJS"] },
        { name: "Express.js", aliases: ["Express", "ExpressJS"] },
        { name: "Next.js", aliases: ["NextJS"] },
        { name: "Bootstrap", aliases: [] },
        { name: "Tailwind CSS", aliases: ["Tailwind"] },
        { name: "REST API", aliases: ["RESTful API", "REST APIs"] },
        { name: "GraphQL", aliases: [] }
    ],

    databases: [
        { name: "MongoDB", aliases: [] },
        { name: "MySQL", aliases: [] },
        { name: "PostgreSQL", aliases: ["Postgres"] },
        { name: "Oracle Database", aliases: ["Oracle DB"] },
        { name: "SQL", aliases: ["Structured Query Language"] },
        { name: "Redis", aliases: [] },
        { name: "Microsoft SQL Server", aliases: ["MSSQL"] },
        { name: "Firebase", aliases: [] }
    ],

    dataAndAI: [
        { name: "Artificial Intelligence", aliases: ["AI"] },
        { name: "Machine Learning", aliases: ["ML"] },
        { name: "Deep Learning", aliases: ["DL"] },
        { name: "Natural Language Processing", aliases: ["NLP"] },
        { name: "Computer Vision", aliases: [] },
        { name: "Data Science", aliases: [] },
        { name: "Data Analysis", aliases: ["Data Analytics"] },
        { name: "Data Visualization", aliases: [] },
        { name: "Big Data", aliases: [] },
        { name: "TensorFlow", aliases: [] },
        { name: "PyTorch", aliases: [] },
        { name: "Scikit-learn", aliases: ["Sklearn"] },
        { name: "Pandas", aliases: [] },
        { name: "NumPy", aliases: [] },
        { name: "Power BI", aliases: [] },
        { name: "Tableau", aliases: [] },
        { name: "Microsoft Excel", aliases: ["Excel"] }
    ],

    cloudAndDevOps: [
        { name: "AWS", aliases: ["Amazon Web Services"] },
        { name: "Microsoft Azure", aliases: ["Azure"] },
        { name: "Google Cloud Platform", aliases: ["GCP", "Google Cloud"] },
        { name: "Docker", aliases: [] },
        { name: "Kubernetes", aliases: ["K8s"] },
        { name: "Jenkins", aliases: [] },
        { name: "Git", aliases: [] },
        { name: "GitHub", aliases: [] },
        { name: "GitLab", aliases: [] },
        { name: "Linux", aliases: [] },
        { name: "CI/CD", aliases: ["Continuous Integration", "Continuous Deployment"] },
        { name: "Terraform", aliases: [] }
    ],

    cybersecurity: [
        { name: "Cybersecurity", aliases: ["Cyber Security", "Information Security"] },
        { name: "Network Security", aliases: [] },
        { name: "Ethical Hacking", aliases: ["Penetration Testing"] },
        { name: "Cryptography", aliases: [] },
        { name: "Vulnerability Assessment", aliases: [] },
        { name: "Firewall Management", aliases: [] },
        { name: "SIEM", aliases: [] }
    ],

    embeddedAndElectronics: [
        { name: "Arduino", aliases: [] },
        { name: "ESP32", aliases: [] },
        { name: "8051 Microcontroller", aliases: ["8051"] },
        { name: "ARM", aliases: ["ARM Architecture"] },
        { name: "Raspberry Pi", aliases: [] },
        { name: "Microcontrollers", aliases: ["MCU"] },
        { name: "UART", aliases: [] },
        { name: "SPI", aliases: [] },
        { name: "I2C", aliases: ["I²C"] },
        { name: "Digital Electronics", aliases: [] },
        { name: "Analog Electronics", aliases: [] },
        { name: "VLSI", aliases: ["Very Large Scale Integration"] },
        { name: "Verilog", aliases: [] },
        { name: "SystemVerilog", aliases: [] },
        { name: "FPGA", aliases: ["Field Programmable Gate Array"] },
        { name: "PCB Design", aliases: ["Printed Circuit Board Design"] },
        { name: "Signal Processing", aliases: ["Digital Signal Processing"] },
        { name: "MATLAB Simulink", aliases: ["Simulink"] },
        { name: "RTOS", aliases: ["Real Time Operating System"] },
        { name: "CAN Protocol", aliases: ["CAN Bus"] }
    ],

    mechanicalEngineering: [
        { name: "AutoCAD", aliases: [] },
        { name: "SolidWorks", aliases: [] },
        { name: "CATIA", aliases: [] },
        { name: "ANSYS", aliases: [] },
        { name: "Finite Element Analysis", aliases: ["FEA"] },
        { name: "Computer Aided Design", aliases: ["CAD"] },
        { name: "Computer Aided Manufacturing", aliases: ["CAM"] },
        { name: "Thermodynamics", aliases: [] },
        { name: "Fluid Mechanics", aliases: [] },
        { name: "Manufacturing Processes", aliases: [] }
    ],

    civilEngineering: [
        { name: "Structural Analysis", aliases: [] },
        { name: "Revit", aliases: [] },
        { name: "STAAD Pro", aliases: ["STAAD"] },
        { name: "ETABS", aliases: [] },
        { name: "Civil 3D", aliases: [] },
        { name: "Quantity Surveying", aliases: [] },
        { name: "Project Estimation", aliases: [] },
        { name: "Construction Management", aliases: [] }
    ],

    financeAndAccounting: [
        { name: "Financial Analysis", aliases: [] },
        { name: "Financial Modeling", aliases: [] },
        { name: "Accounting", aliases: [] },
        { name: "Bookkeeping", aliases: [] },
        { name: "Auditing", aliases: [] },
        { name: "Taxation", aliases: ["Tax Accounting"] },
        { name: "Budgeting", aliases: [] },
        { name: "Risk Management", aliases: [] },
        { name: "QuickBooks", aliases: [] },
        { name: "SAP", aliases: [] }
    ],

    marketingAndSales: [
        { name: "Digital Marketing", aliases: [] },
        { name: "Search Engine Optimization", aliases: ["SEO"] },
        { name: "Search Engine Marketing", aliases: ["SEM"] },
        { name: "Social Media Marketing", aliases: ["SMM"] },
        { name: "Content Marketing", aliases: [] },
        { name: "Email Marketing", aliases: [] },
        { name: "Google Analytics", aliases: ["GA4"] },
        { name: "Salesforce", aliases: [] },
        { name: "Lead Generation", aliases: [] },
        { name: "Market Research", aliases: [] },
        { name: "Customer Relationship Management", aliases: ["CRM"] }
    ],

    humanResources: [
        { name: "Human Resources", aliases: ["Human Resource Management"] },
        { name: "Recruitment", aliases: ["Talent Acquisition"] },
        { name: "Employee Relations", aliases: [] },
        { name: "Payroll Management", aliases: [] },
        { name: "Performance Management", aliases: [] },
        { name: "Training and Development", aliases: [] },
        { name: "HR Management", aliases: [] }
    ],

    healthcare: [
        { name: "Patient Care", aliases: [] },
        { name: "Clinical Research", aliases: [] },
        { name: "Medical Coding", aliases: [] },
        { name: "Medical Terminology", aliases: [] },
        { name: "Electronic Health Records", aliases: ["EHR"] },
        { name: "Healthcare Management", aliases: [] },
        { name: "Pharmacology", aliases: [] },
        { name: "Laboratory Techniques", aliases: [] }
    ],

    designAndCreative: [
        { name: "UI Design", aliases: ["User Interface Design"] },
        { name: "UX Design", aliases: ["User Experience Design"] },
        { name: "Figma", aliases: [] },
        { name: "Adobe Photoshop", aliases: ["Photoshop"] },
        { name: "Adobe Illustrator", aliases: ["Illustrator"] },
        { name: "Adobe Premiere Pro", aliases: ["Premiere Pro"] },
        { name: "Graphic Design", aliases: [] },
        { name: "Wireframing", aliases: [] },
        { name: "Prototyping", aliases: [] }
    ],

    businessAndManagement: [
        { name: "Project Management", aliases: [] },
        { name: "Agile Methodology", aliases: ["Agile"] },
        { name: "Scrum", aliases: [] },
        { name: "Business Analysis", aliases: [] },
        { name: "Business Development", aliases: [] },
        { name: "Strategic Planning", aliases: [] },
        { name: "Operations Management", aliases: [] },
        { name: "Supply Chain Management", aliases: ["SCM"] },
        { name: "Microsoft PowerPoint", aliases: ["PowerPoint"] },
        { name: "Microsoft Word", aliases: ["Word"] }
    ],

    softSkills: [
        { name: "Communication", aliases: ["Communication Skills"] },
        { name: "Leadership", aliases: ["Leadership Skills"] },
        { name: "Teamwork", aliases: ["Team Collaboration"] },
        { name: "Problem Solving", aliases: ["Problem-Solving"] },
        { name: "Critical Thinking", aliases: [] },
        { name: "Time Management", aliases: [] },
        { name: "Adaptability", aliases: [] },
        { name: "Creativity", aliases: [] },
        { name: "Decision Making", aliases: ["Decision-Making"] },
        { name: "Interpersonal Skills", aliases: [] }
    ]
};

// --------------------------------------------------
// 2. TEXT NORMALIZATION AND SKILL MATCHING
// --------------------------------------------------

function normalizeText(text = "") {
    if (typeof text !== "string") {
        return "";
    }

    return text
        .normalize("NFKC")
        .replace(/[–—]/g, "-")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
}

function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesSkill(text, phrase) {
    const normalizedPhrase = normalizeText(phrase);

    // Single-letter abbreviations need stricter matching.
    if (normalizedPhrase === "c") {
        return /(?<![a-z0-9+#])c(?![a-z0-9+#])/i.test(text);
    }

    if (normalizedPhrase === "r") {
        return /\br\s+programming\b|\br\s+language\b/i.test(text);
    }

    if (normalizedPhrase === "go") {
        return /\bgo\s+programming\b/i.test(text);
    }

    // Avoid treating generic "AI" as proof of Artificial Intelligence.
    if (normalizedPhrase === "ai") {
        return /\bai\s+(?:development|engineering|research|models|systems)\b/i.test(text);
    }

    const escaped = escapeRegex(normalizedPhrase);
    const pattern = `(?<![a-z0-9])${escaped}(?![a-z0-9])`;

    return new RegExp(pattern, "i").test(text);
}

// --------------------------------------------------
// 3. EXTRACT SKILLS AND THEIR EVIDENCE
// --------------------------------------------------


function getSkillMatches(text, skill) {
    const skillDefinition = Object.values(skillCategories)
        .flat()
        .find(item => item.name === skill.name);

    const aliases = skillDefinition?.aliases || [];

    const terms = [skill.name, ...aliases];

    return terms.filter(term =>
        matchesSkill(text, term)
    );
}


function getResumeSection(line) {
    const heading = line.trim().toLowerCase().replace(/[:\s]+$/, "");

    if (/^(skills|technical skills|core competencies|key skills)$/.test(heading)) {
        return "skills";
    }

    if (/^(experience|work experience|employment history|professional experience)$/.test(heading)) {
        return "experience";
    }

    if (/^(projects|academic projects|personal projects)$/.test(heading)) {
        return "projects";
    }

    if (/^(education|academic background|qualifications)$/.test(heading)) {
        return "education";
    }

    if (/^(certifications|certificates|licenses)$/.test(heading)) {
        return "certifications";
    }

    return null;
}

function findSkillEvidence(text, skill) {
    const lines = text.split(/\r?\n/);
    let currentSection = "other";
    const evidence = [];

    for (const line of lines) {
        const detectedSection = getResumeSection(line);

        if (detectedSection) {
            currentSection = detectedSection;
            continue;
        }

        if (getSkillMatches(normalizeText(line), skill).length > 0) {
            evidence.push({
                section: currentSection,
                text: line.trim().slice(0, 250)
            });
        }
    }

    return evidence;
}

function extractSkills(text = "") {
    if (typeof text !== "string" || !text.trim()) {
        return [];
    }

    const normalizedText = normalizeText(text);
    const foundSkills = [];

    for (const [category, skills] of Object.entries(skillCategories)) {
        for (const skill of skills) {
            const matchedTerms = getSkillMatches(normalizedText, skill);

            if (matchedTerms.length > 0) {
                foundSkills.push({
                    name: skill.name,
                    category,
                    matchedTerms: [...new Set(matchedTerms)]
                });
            }
        }
    }

    return foundSkills;
}

// --------------------------------------------------
// 4. CLASSIFY REQUIRED AND PREFERRED SKILLS
// --------------------------------------------------

function classifyJobRequirements(jobDescription) {
    const lines = jobDescription.split(/\r?\n/);
    const requirements = [];

    let currentType = "required";

    for (const line of lines) {
        const normalizedLine = normalizeText(line);

        if (
            /\b(preferred|nice to have|good to have|bonus|desirable|optional)\b/i.test(normalizedLine)
        ) {
            currentType = "preferred";
        } else if (
            /\b(required|mandatory|must have|essential|minimum requirements)\b/i.test(normalizedLine)
        ) {
            currentType = "required";
        }

        const sentenceSkills = extractSkills(line);

        for (const skill of sentenceSkills) {
            const existing = requirements.find(
                item => item.name === skill.name
            );

            if (!existing) {
                requirements.push({
                    ...skill,
                    requirementType: currentType
                });
            } else if (currentType === "required") {
                // Required takes priority if the same skill appears in both.
                existing.requirementType = "required";
            }
        }
    }

    return requirements;
}

// --------------------------------------------------
// 5. WEIGHTED SKILL MATCHING SCORE
// --------------------------------------------------

function calculateSkillScore(requiredSkills, matchedSkills) {
    const required = requiredSkills.filter(
        skill => skill.requirementType === "required"
    );

    const preferred = requiredSkills.filter(
        skill => skill.requirementType === "preferred"
    );

    const matchedNames = new Set(
        matchedSkills.map(skill => skill.name)
    );

    const requiredCoverage = required.length
        ? required.filter(skill => matchedNames.has(skill.name)).length / required.length
        : null;

    const preferredCoverage = preferred.length
        ? preferred.filter(skill => matchedNames.has(skill.name)).length / preferred.length
        : null;

    let score = null;

    if (requiredCoverage !== null && preferredCoverage !== null) {
        score = Math.round(
            (requiredCoverage * 0.7 + preferredCoverage * 0.3) * 100
        );
    } else if (requiredCoverage !== null) {
        score = Math.round(requiredCoverage * 100);
    } else if (preferredCoverage !== null) {
        score = Math.round(preferredCoverage * 100);
    }

    return {
        score,
        requiredCoverage: requiredCoverage === null
            ? null
            : Math.round(requiredCoverage * 100),
        preferredCoverage: preferredCoverage === null
            ? null
            : Math.round(preferredCoverage * 100),
        requiredSkillCount: required.length,
        preferredSkillCount: preferred.length
    };
}

// --------------------------------------------------
// 6. BASIC EXPERIENCE ANALYSIS
// --------------------------------------------------

function extractExperienceYears(text) {
    const normalized = normalizeText(text);

    const matches = [
        ...normalized.matchAll(
            /(\d+(?:\.\d+)?)\s*\+?\s*(?:years?|yrs)\s+(?:of\s+)?(?:experience|exp)/g
        )
    ];

    if (matches.length === 0) {
        return null;
    }

    return Math.max(
        ...matches.map(match => Number(match[1]))
    );
}

function analyzeExperience(resumeText, jobDescription) {
    const resumeYears = extractExperienceYears(resumeText);

    const jobYears = extractExperienceYears(jobDescription);

    let status = "Not specified";

    if (resumeYears !== null && jobYears !== null) {
        status = resumeYears >= jobYears
            ? "Meets stated experience requirement"
            : "Below stated experience requirement";
    } else if (resumeYears !== null) {
        status = "Resume experience duration identified";
    } else if (jobYears !== null) {
        status = "Job experience requirement identified; resume duration not found";
    }

    return {
        resumeExperienceYears: resumeYears,
        requiredExperienceYears: jobYears,
        status
    };
}

// --------------------------------------------------
// 7. BASIC EDUCATION ANALYSIS
// --------------------------------------------------

const educationLevels = [
    {
        level: "PhD",
        terms: ["phd", "doctor of philosophy", "doctoral degree"]
    },
    {
        level: "Master's",
        terms: ["master's", "masters", "m.tech", "m.e.", "mba", "m.sc", "msc", "mca"]
    },
    {
        level: "Bachelor's",
        terms: ["bachelor", "b.tech", "b.e.", "b.sc", "bca", "bba", "undergraduate"]
    },
    {
        level: "Diploma",
        terms: ["diploma"]
    }
];

function extractEducation(text) {
    const normalized = normalizeText(text);

    return educationLevels
        .filter(level =>
            level.terms.some(term => matchesSkill(normalized, term))
        )
        .map(level => level.level);
}

function analyzeEducation(resumeText, jobDescription) {
    const resumeEducation = extractEducation(resumeText);
    const requiredEducation = extractEducation(jobDescription);

    const matchedEducation = requiredEducation.filter(level =>
        resumeEducation.includes(level)
    );

    const missingEducation = requiredEducation.filter(level =>
        !resumeEducation.includes(level)
    );

    return {
        resumeEducation,
        requiredEducation,
        matchedEducation,
        missingEducation,
        status: requiredEducation.length === 0
            ? "No specific education requirement detected"
            : matchedEducation.length > 0
                ? "A stated education level was found in the resume"
                : "No matching education level detected"
    };
}

// --------------------------------------------------
// 8. GENERATE SUGGESTIONS
// --------------------------------------------------

function generateSuggestions(result) {
    const suggestions = [];

    if (result.missingRequiredSkills.length > 0) {
        suggestions.push(
            `Review these required skills and add relevant evidence where applicable: ${result.missingRequiredSkills.map(skill => skill.name).join(", ")}.`
        );
    }

    if (result.missingPreferredSkills.length > 0) {
        suggestions.push(
            `Consider demonstrating these preferred skills if you have experience with them: ${result.missingPreferredSkills.map(skill => skill.name).join(", ")}.`
        );
    }

    if (result.experience.status.includes("Below")) {
        suggestions.push(
            "The resume's stated experience duration is below the job description's stated requirement. Highlight relevant projects and practical experience accurately."
        );
    }

    if (result.education.missingEducation.length > 0) {
        suggestions.push(
            "Review the job's education requirements and make your actual qualifications clear."
        );
    }

    if (suggestions.length === 0) {
        suggestions.push(
            "Your resume contains the recognized job-description skills. Review the evidence and ensure your achievements are clearly explained."
        );
    }

    return suggestions;
}

// --------------------------------------------------
// 9. MAIN RESUME ANALYSIS FUNCTION
// --------------------------------------------------

function analyzeResume(resumeText, jobDescription) {
    if (typeof resumeText !== "string" || !resumeText.trim()) {
        throw new Error("Resume text is required.");
    }

    if (typeof jobDescription !== "string" || !jobDescription.trim()) {
        throw new Error("Job description is required.");
    }

    const resumeSkills = extractSkills(resumeText);
    const jobSkills = classifyJobRequirements(jobDescription);

    const resumeSkillNames = new Set(
        resumeSkills.map(skill => skill.name)
    );

    const matchedSkills = jobSkills.filter(skill =>
        resumeSkillNames.has(skill.name)
    );

    const missingSkills = jobSkills.filter(skill =>
        !resumeSkillNames.has(skill.name)
    );

    const matchedSkillsWithEvidence = matchedSkills.map(skill => ({
        ...skill,
        evidence: findSkillEvidence(resumeText, skill)
    }));

    const missingRequiredSkills = missingSkills.filter(
        skill => skill.requirementType === "required"
    );

    const missingPreferredSkills = missingSkills.filter(
        skill => skill.requirementType === "preferred"
    );

    const score = calculateSkillScore(jobSkills, matchedSkills);

    const result = {
        matchScore: score.score,
        scoreType: "Weighted rule-based skill coverage",

        skillAnalysis: {
            totalResumeSkills: resumeSkills.length,
            totalJobSkills: jobSkills.length,
            totalMatchedSkills: matchedSkills.length,
            totalMissingSkills: missingSkills.length,
            matchedSkills: matchedSkillsWithEvidence,
            missingSkills,
            missingRequiredSkills,
            missingPreferredSkills,
            requiredCoverage: score.requiredCoverage,
            preferredCoverage: score.preferredCoverage
        },

        resumeSkills,

        experience: analyzeExperience(
            resumeText,
            jobDescription
        ),

        education: analyzeEducation(
            resumeText,
            jobDescription
        ),

        suggestions: []
    };

    result.suggestions = generateSuggestions({
        missingRequiredSkills,
        missingPreferredSkills,
        experience: result.experience,
        education: result.education
    });

    return result;
}

// --------------------------------------------------
// 10. EXPORT FUNCTIONS
// --------------------------------------------------

export {
    skillCategories,
    extractSkills,
    classifyJobRequirements,
    analyzeExperience,
    analyzeEducation,
    analyzeResume
};
