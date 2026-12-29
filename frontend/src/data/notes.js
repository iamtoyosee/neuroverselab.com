import hardware from "../assets/blog-hardware.jpg";
import netflix from "../assets/netflix-25.jpg";
import inly from "../assets/blog-inly.jpg";
import esp32 from "../assets/blog-esp32.jpg";
import defcon from "../assets/blog-defcon.jpg";
import becoming from "../assets/blog-becoming.jpg";

// Everything on the blog page. The articles are listed but don't link anywhere yet.

// The three stories at the top. `accent` is the part of the title in purple,
// `series` is the id of the series the link jumps to.
export const stories = [
  {
    title: "Explore Hardware Engineering",
    accent: "With\u00a0Me",
    text: "I started with a blinking LED. Now I'm building a second brain with an ESP32\u2011S3. Somewhere in between, I got into an argument with a servo.",
    short: "The hardware diaries",
    series: "hardware",
    image: hardware,
    alt: "Illustration of Aminat inspecting a servo motor beside a city bay",
    position: "43% center",
  },
  {
    title: "Netflix taught me failure",
    accent: "is an option.",
    text: "How much of a risk would you take as an intern? I spent a summer thinking about what I could try, what might go wrong and who I'd tell first.",
    short: "A summer at Netflix",
    series: "becoming",
    image: netflix,
    alt: "Aminat sitting in front of a large red 25 and the Netflix logo",
    position: "center 23%",
  },
  {
    title: "What if you could watch your food",
    accent: "digest?",
    text: "You ate it. Now what? I imagined a device that could show me what happens after the last bite. Meet Inly, my first sketch of that idea.",
    short: "After the last bite",
    series: "what-if",
    image: inly,
    alt: "Concept picture of Inly, a smooth handheld device",
  },
];

export const series = [
  {
    id: "ai-safety",
    name: "AI Safety",
    image: defcon,
    caption: "At DEF CON",
    notes: [
      {
        label: "Model building",
        title: "How I built an LLM from scratch",
        text: "I wanted to understand the space between typing a sentence and getting the next word back. So I built a small language model and followed one prediction through it.",
      },
      {
        label: "Agent accountability",
        title: "When an AI agent acts as you, who's responsible?",
        text: "One account, two possible actors. In TrailAnalyzer, I'm exploring what an activity log can tell us about who made a change and when the honest answer is \"unknown.\"",
      },
      {
        label: "Evidence and evaluation",
        title: "Can I trust an answer just because it fits a schema?",
        text: "My agent returned a neatly structured verdict. Then I went looking for the evidence. What should I check before I believe it?",
      },
    ],
  },
  {
    id: "hardware",
    name: "Hardware",
    image: esp32,
    caption: "ESP32-S3, on the bench",
    // The license of this photo requires the credit: keep it with the picture
    credit: {
      title: "ESP32-S3 on paper",
      url: "https://commons.wikimedia.org/wiki/File:ESP32-S3_on_paper.jpg",
      author: "VectorVoyager",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    notes: [
      {
        label: "Arduino",
        title: "Learning electronics by breaking things",
        text: "The sensor worked. The code worked. The servo had other plans. It took one missing ground connection to show me what a signal needs to mean anything.",
      },
      {
        label: "ESP32-S3",
        title: "Building my second brain with an ESP32\u2011S3",
        text: "My best ideas arrive when my laptop is closed. I'm starting with a tiny board and one question. How quickly can I save a thought and get back to whatever I was doing?",
      },
      {
        label: "Privacy by design",
        title: "What should my second brain forget?",
        text: "I want a device that remembers my ideas. I also want to be able to change my mind about what it keeps. How do I design for both?",
      },
    ],
  },
  {
    id: "what-if",
    name: "What If?",
    image: inly,
    caption: "Inly, product concept",
    notes: [
      {
        label: "Inly",
        title: "What if you could watch your food digest?",
        text: "You take a bite. You swallow. Then what? Inly is my concept for a device that could make that invisible journey easier to understand.",
      },
      {
        label: "Made to order",
        title: "What if you could redesign a dress before ordering it?",
        text: "I love the dress. I just want longer sleeves, a higher neckline and a different shade of pink. What would a factory need to make those choices possible?",
      },
      {
        label: "Retail in Lagos",
        title: "What if a shopkeeper could talk to her inventory?",
        text: "Imagine a busy shop in Lagos. A delivery arrives, customers are waiting, and the owner needs to update stock. Could she do it by speaking?",
      },
    ],
  },
  {
    id: "becoming",
    name: "Becoming",
    image: becoming,
    position: "center 30%",
    caption: "Behind the lab",
    notes: [
      {
        label: "Netflix",
        title: "Netflix taught me failure is an option",
        text: "What does it feel like to take a risk when you're the intern? A reflection on the difference between trying something uncertain and being careless.",
      },
      {
        label: "OSCP",
        title: "How I failed my first OSCP attempt",
        text: "What I thought I knew, what I could do under pressure, and the uncomfortable distance between the two.",
      },
      {
        label: "NeuroVerseLab",
        title: "My journey into building a personal brand",
        text: "I wanted one place for the engineer, the tinkerer and the person who keeps asking \"what if?\" That's how I started rethinking NeuroVerseLab.",
      },
    ],
  },
];
