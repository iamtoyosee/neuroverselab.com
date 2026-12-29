import defcon from "../assets/about-defcon.jpg";
import netflix from "../assets/about-netflix-25.jpg";
import blackhat from "../assets/blackhat.jpeg";

// The three parts of the About page. Edit the wording here.
const chapters = [
  {
    id: "break",
    verb: "Break",
    photo: defcon,
    caption: "Defcon Engage 2024",
    position: "center",
    paragraphs: [
      "While preparing for my OSCP, I spent countless hours on Hack The Box and TryHackMe learning how to break into web applications and operating systems. These days, that same curiosity has led me to prompt injection and jailbreaking, exploring how AI can be manipulated and how we can protect the personal information we increasingly entrust to it.",
      "At Infoprive I spent a summer running penetration tests and vulnerability assessments: finding the way in, then helping clients close it. At Toyota I looked for what could go wrong across cloud accounts and AI systems, then worked on the fixes.",
    ],
  },
  {
    id: "build",
    verb: "Build",
    photo: netflix,
    caption: "Netflix 2026",
    position: "center 78%",
    dark: true,
    paragraphs: [
      "Finding the hole is only half the job. At Esentry I helped a startup team design, build and ship a compliance platform from scratch. At Toyota I built security scanning into developers' workflows, so vulnerabilities in the company's own code could be found and fixed. At Netflix I led the launch of a security tool that AI coding agents use to catch vulnerabilities before code reaches review.",
      "And because I like to know what's inside the box, I built a language model from scratch.",
    ],
  },
  {
    id: "teach",
    verb: "Teach",
    photo: blackhat,
    caption: "Black Hat USA 2024",
    position: "center",
    paragraphs: [
      "I know I understand something when I can help someone else get it. I spent over a year teaching Algebra, Calculus and Statistics at Navarro College, with 10 to 15 students a week. Then came Python at the University of North Texas, where I helped students in the lab hunt down the bugs in their code.",
      "I also started a Google Developer Student Club at Navarro, and it grew to more than 150 members.",
      "I love to break complex technical concepts into simple ones that are easy to understand. That now helps me communicate excellently with technical and non-technical people, across any domain.",
    ],
  },
];

export default chapters;
