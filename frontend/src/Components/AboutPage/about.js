import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";
import Navbar from "../Navbar/navabar";
import Footer from "../Footer/Footer";
import Reveal from "../Reveal/Reveal";
import Me from "../../assets/about-sofa.jpg";
import chapters from "../../data/about";

const links = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/aminat-usman-5169b6173/", Icon: FaLinkedinIn },
  { name: "GitHub", href: "https://github.com/iamtoyosee", Icon: FaGithub },
  { name: "YouTube", href: "https://www.youtube.com/@user-rr1vx4vc8s", Icon: FaYoutube },
  { name: "X", href: "https://x.com/BTG1011", Icon: FaXTwitter },
];

// A verb in the headline that jumps to its part of the page
const VerbLink = ({ to, children }) => (
  <a
    href={`#${to}`}
    onClick={(e) => {
      e.preventDefault();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document
        .getElementById(to)
        .scrollIntoView({ behavior: still ? "auto" : "smooth" });
    }}
    className="text-accent underline decoration-[0.06em] underline-offset-[0.12em] decoration-accent-light transition hover:decoration-accent"
  >
    {children}
  </a>
);

// Cards that turn a subject into one plain sentence when pressed
const Subjects = ({ subjects }) => {
  const [open, setOpen] = useState([]);
  const toggle = (name) =>
    setOpen(open.includes(name) ? open.filter((n) => n !== name) : [...open, name]);

  return (
    <div>
      <p className="text-base font-medium text-zinc-600 mb-3">
        Tap a subject to see it made simple.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {subjects.map(({ name, sign, simply, color }) => {
          const isOpen = open.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(name)}
              className={`h-[172px] sm:h-[148px] rounded-2xl p-4 sm:p-5 text-left flex flex-col justify-between transition motion-safe:hover:-translate-y-1 motion-safe:hover:-rotate-1 ${color}`}
            >
              <span className="flex items-center justify-between w-full text-base font-semibold">
                {name}
                <span aria-hidden="true" className={`text-xl leading-none transition ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </span>
              {isOpen ? (
                <span className="text-base leading-snug">{simply}</span>
              ) : (
                <span aria-hidden="true" className="font-display font-semibold text-[26px] sm:text-[32px] leading-none whitespace-nowrap">
                  {sign}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Chapter = ({ chapter, flip }) => {
  const { id, verb, photo, caption, position, paragraphs, subjects, closing, dark } = chapter;

  return (
    <section
      id={id}
      className={`scroll-mt-16 ${dark ? "bg-[#2E1065] text-white" : "bg-cream"}`}
    >
      <div className="max-w-[1240px] mx-auto px-6 py-20 lg:py-28 grid gap-10 lg:gap-20 lg:grid-cols-2 items-center">
        <Reveal className={flip ? "lg:order-2" : ""}>
          <figure className="m-0">
            <img
              src={photo}
              alt={caption}
              loading="lazy"
              style={{ objectPosition: position }}
              className="w-full aspect-[5/4] lg:aspect-[4/5] lg:max-h-[620px] object-cover rounded-3xl"
            />
            <figcaption
              className={`mt-3.5 text-base ${dark ? "text-accent-light" : "text-zinc-600"}`}
            >
              {caption}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-display font-semibold text-[clamp(64px,10vw,144px)] leading-[0.95] tracking-[-0.04em] mb-8">
            {verb}
          </h2>
          <div
            className={`flex flex-col gap-5 text-[19px] leading-[1.7] max-w-[56ch] ${
              dark ? "text-violet-100" : "text-zinc-700"
            }`}
          >
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {subjects && <Subjects subjects={subjects} />}
            {closing && <p className="font-medium text-zinc-900">{closing}</p>}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="font-body text-zinc-900 bg-white">
      <Navbar />

      {/* Opening */}
      <section className="max-w-[1240px] mx-auto px-6 pt-32 pb-20 lg:pt-40 lg:pb-28 grid gap-12 lg:gap-16 lg:grid-cols-[1.35fr_1fr] items-center">
        <div>
          <p className="text-[21px] font-medium text-zinc-600 mb-5">
            So who am I?
          </p>
          <h1 className="font-display font-semibold text-[clamp(44px,6.2vw,88px)] leading-[1.04] tracking-[-0.03em]">
            I <VerbLink to="break">break</VerbLink>,{" "}
            <VerbLink to="build">build</VerbLink> and{" "}
            <VerbLink to="teach">teach</VerbLink> things.
          </h1>
          <p className="mt-8 text-[19px] leading-[1.7] text-zinc-700 max-w-[52ch]">
            I'm Aminat, a security engineer and computer science student at the
            University of North Texas.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href="mailto:blacktechiegirl@gmail.com?subject=Contact%20Request"
              className="inline-flex items-center min-h-[48px] px-5 sm:px-7 rounded-full bg-black text-white font-semibold text-base transition hover:bg-accent"
            >
              Contact Me
            </a>
            {links.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-zinc-300 flex items-center justify-center transition hover:border-zinc-900"
              >
                <Icon size={19} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <img
          src={Me}
          alt="Aminat Usman"
          className="w-full max-h-[680px] aspect-[4/5] object-cover rounded-3xl"
        />
      </section>

      {chapters.map((chapter, i) => (
        <Chapter key={chapter.id} chapter={chapter} flip={i % 2 === 1} />
      ))}

      <Footer />
    </div>
  );
};

export default About;
