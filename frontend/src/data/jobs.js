import esentry from "../assets/esentry.png";
import infoprive from "../assets/infoprive.png";
import netflix from "../assets/netflix.png";
import navarro from "../assets/nc.png";
import toyota from "../assets/toyota.png";
import unt from "../assets/unt.png";

// Jobs shown in the Experience section on the home page: security work
// first, then teaching.
// To add a logo: put the file in src/assets, import it here and set `logo`.
// Add `roundLogo: true` if the logo is on a solid colored block.
// While a job has no `logo`, its card shows an empty logo space.
const jobs = [
  {
    company: "Netflix",
    role: "Security Management Intern",
    dates: "May to August 2026",
    summary:
      "I led the production launch of a security tool that AI coding agents call to catch vulnerabilities before code reaches review. Adoption grew by more than 300%.",
    logo: netflix,
    roundLogo: true,
  },
  {
    company: "Toyota",
    role: "Security Engineer Intern",
    dates: "May 2025 to April 2026",
    summary:
      "I found and fixed security risks across AWS and Microsoft 365, added security scanning to developers' workflows, and assessed AI security risks.",
    logo: toyota,
  },
  {
    company: "Esentry",
    role: "Security Software Engineer Intern",
    dates: "May to August 2024",
    summary:
      "I helped design, build and ship a compliance platform from scratch with a startup team, shaped by what security auditors told us they needed.",
    logo: esentry,
  },
  {
    company: "Infoprive",
    role: "Security Engineer",
    dates: "May to August 2023",
    summary:
      "I ran penetration tests, vulnerability assessments and security audits, and worked with clients to fix what we found.",
    logo: infoprive,
    roundLogo: true,
  },
  {
    company: "University of North Texas",
    role: "Teaching Assistant",
    dates: "Fall 2026",
    summary:
      "I taught mostly Python, helping students through their labs and debugging their code with them.",
    logo: unt,
    roundLogo: true,
  },
  {
    company: "Navarro College",
    role: "Peer Math Tutor",
    dates: "August 2023 to December 2024",
    summary:
      "I tutored 10 to 15 students a week in algebra, precalculus, calculus and statistics, and students often asked for me.",
    logo: navarro,
    roundLogo: true,
  },
];

export default jobs;
