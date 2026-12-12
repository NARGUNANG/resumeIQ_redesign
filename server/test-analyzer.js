
import { analyzeResume } from "./services/resumeAnalyzer.js";

const resume = `
JOHN SMITH
Electronics and Communication Engineering Student

TECHNICAL SKILLS
C, Java, Python, Arduino, ESP32, 8051 Microcontroller
Digital Electronics, MATLAB, Git

PROJECTS
Developed a Smart Home Automation project using ESP32.
Designed a temperature monitoring system using Arduino.

EDUCATION
Bachelor of Engineering in Electronics and Communication Engineering.

EXPERIENCE
1 year of experience in embedded systems.
`;

const jobDescription = `
Job Title: Embedded Systems Engineer

Required Skills:
- C programming
- Embedded C
- Microcontrollers
- Digital Electronics
- UART
- Python

Preferred Skills:
- Arduino
- ESP32
- MATLAB
- RTOS

Education:
Bachelor's degree in Electronics or related engineering.

Experience:
2 years of experience.
`;

const result = analyzeResume(resume, jobDescription);

console.log(
    JSON.stringify(result, null, 2)
);
