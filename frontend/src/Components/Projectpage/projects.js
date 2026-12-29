import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineArrowRight, AiOutlineClose } from "react-icons/ai";
import Navbar from "../Navbar/navabar";
import Footer from "../Footer/Footer";
import projects from "../../data/projects";
import samples from "./Samples";
import "./projects.css";

// The three projects at the top. `accent` is the part of the title in purple.
const features = [
  {
    slug: "trailanalyzer",
    title: "Was it you or",
    accent: "your AI agent?",
    text: "An AWS log shows your name. But what if an agent used your credentials? I built TrailAnalyzer to explore how much the record can really tell us.",
    action: "Explore project",
  },
  {
    slug: "pii-detector",
    title: "What did you",
    accent: "just paste?",
    text: "A support ticket can carry a customer's phone number straight into a prompt. PII Detector helps catch those details while the text is still in your browser.",
    action: "Try redaction",
  },
  {
    slug: "validate-security-findings",
    title: "Which alerts",
    accent: "actually matter?",
    text: "A scanner can find the same issue in several places. I built a tool to group duplicates and ask whether the flagged code can even run.",
    action: "Explore project",
  },
].map((feature) => ({
  ...feature,
  project: projects.find((project) => project.slug === feature.slug),
}));

const filters = ["All", ...new Set(projects.map((project) => project.category))];

const number = (i) => String(i + 1).padStart(2, "0");
const label = "font-semibold text-[13px] uppercase tracking-[0.1em] text-accent-text";
const solid =
  "inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-black text-white font-semibold text-base transition hover:bg-accent-text";
const underlined =
  "inline-flex items-center min-h-[44px] font-semibold text-base underline underline-offset-8 decoration-2 decoration-accent-text transition hover:text-accent-text";

const Art = ({ project, size = "" }) => (
  <div className={`project-art ${size}`} style={{ backgroundColor: project.wash }}>
    <div className="project-window">
      <img src={project.cover} alt="" />
    </div>
  </div>
);

// The live version (when there is one) and the code
const OutsideLinks = ({ project }) => (
  <>
    {project.url !== project.github && (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={underlined}>
        {project.urlLabel}
      </a>
    )}
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} on GitHub`}
      className={underlined}
    >
      GitHub
    </a>
  </>
);

const Spotlight = ({ onOpen }) => {
  const [current, setCurrent] = useState(0);
  const { project, title, accent, text, action } = features[current];

  return (
    <section aria-label="Featured projects" className="pt-8 lg:pt-11">
      <div
        key={project.slug}
        className="project-enter grid gap-7 lg:gap-[4%] lg:grid-cols-[42fr_54fr] items-center lg:min-h-[460px]"
      >
        <div>
          <p className={label}>Featured project: {project.name}</p>
          <h2 className="mt-4 mb-5 font-display font-semibold text-[clamp(40px,5vw,68px)] leading-[1.03] tracking-[-0.03em]">
            {title} <span className="text-accent-text">{accent}</span>
          </h2>
          <p className="max-w-[44ch] text-[18px] lg:text-[19px] leading-[1.6] text-zinc-700">{text}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={() => onOpen(project)} className={solid}>
              {action} <AiOutlineArrowRight aria-hidden="true" />
            </button>
            <OutsideLinks project={project} />
          </div>
        </div>
        <button
          type="button"
          aria-label={`Open ${project.name}`}
          onClick={() => onOpen(project)}
          className="min-w-0"
        >
          <Art project={project} size="is-large" />
        </button>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-3 lg:gap-6">
        {features.map((feature, i) => (
          <button
            key={feature.slug}
            type="button"
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            className={`flex flex-col sm:flex-row gap-x-3 pt-3 pb-2 min-h-[48px] border-t-2 text-left text-[15px] sm:text-[17px] leading-snug transition ${
              i === current
                ? "border-accent-text text-zinc-900"
                : "border-zinc-300 text-zinc-600 hover:border-zinc-500"
            }`}
          >
            <span className="font-semibold text-accent-text">{number(i)}</span>
            {feature.project.name}
          </button>
        ))}
      </div>
    </section>
  );
};

const Card = ({ project, list, onOpen }) => (
  <article
    className={`project-card project-enter group relative min-w-0 ${
      list
        ? "md:grid md:grid-cols-[155px_1fr] md:gap-7 md:items-center py-5 border-b border-zinc-300"
        : ""
    }`}
  >
    <div className={list ? "hidden md:block" : "mb-5"}>
      <Art project={project} size={list ? "is-thumb" : ""} />
    </div>
    <div>
      <div className="flex justify-between gap-4">
        <span className={label}>
          {number(projects.indexOf(project))} / {project.category}
        </span>
        <span className="text-[14px] text-zinc-600">{project.type}</span>
      </div>
      <h3
        className={`mt-2 font-display font-semibold leading-[1.1] tracking-[-0.02em] transition group-hover:text-accent-text ${
          list ? "text-[26px]" : "text-[clamp(27px,2.8vw,38px)]"
        }`}
      >
        {/* The whole card opens the project */}
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="text-left after:absolute after:inset-0"
        >
          {project.name}
        </button>
      </h3>
      <p className={`mt-2 text-[17px] leading-[1.6] text-zinc-700 ${list ? "" : "max-w-[55ch]"}`}>
        {project.pitch}
      </p>
    </div>
  </article>
);

const Index = ({ onOpen }) => {
  const [filter, setFilter] = useState("All");
  const [list, setList] = useState(false);
  const shown = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <section className="pt-16 lg:pt-20 pb-20">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 className="font-display font-semibold text-[clamp(44px,5.2vw,72px)] leading-none tracking-[-0.03em]">
          Project <span className="text-accent-text">index</span>
        </h2>
        <span aria-live="polite" className={label}>
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="mt-6 mb-8 py-2 border-y border-zinc-300 flex flex-wrap items-center justify-between gap-x-6">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-1 -ml-1">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
              className={`min-h-[44px] px-4 rounded-full text-base transition ${
                name === filter ? "bg-black text-white" : "hover:bg-accent-soft"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Layout" className="flex gap-1">
          {["Grid", "List"].map((name) => {
            const on = (name === "List") === list;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                onClick={() => setList(name === "List")}
                className={`min-h-[44px] px-3 text-base underline-offset-8 transition ${
                  on ? "font-semibold text-accent-text underline" : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>
      <div className={list ? "" : "grid md:grid-cols-2 gap-x-8 gap-y-12 lg:gap-y-14"}>
        {shown.map((project) => (
          <Card key={project.slug} project={project} list={list} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
};

const heading = "mt-7 mb-2 font-display font-semibold text-[24px] tracking-[-0.01em]";

// The window that opens on top of the page
const Notes = ({ project, onClose }) => {
  const dialog = useRef(null);

  useEffect(() => {
    if (project) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [project]);

  const Sample = project && samples[project.slug];

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      aria-labelledby="project-name"
      className="project-dialog m-auto p-0 w-[min(720px,94%)] max-h-[90vh] overscroll-contain rounded-2xl bg-cream text-zinc-900 text-[17px] leading-[1.6]"
    >
      {project && (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between pl-5 sm:pl-9 pr-3 sm:pr-6 py-2 bg-cream border-b border-zinc-300">
            <span className={label}>{project.type}</span>
            <button
              type="button"
              aria-label="Close project"
              onClick={() => dialog.current.close()}
              className="w-12 h-12 rounded-full flex items-center justify-center hover:bg-accent-soft transition"
            >
              <AiOutlineClose size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="px-5 sm:px-9 py-7 sm:py-9">
            <h2
              id="project-name"
              className="font-display font-semibold text-[clamp(34px,5vw,50px)] leading-[1.05] tracking-[-0.03em]"
            >
              {project.name}
            </h2>
            <p className="mt-3 text-zinc-700">{project.oneLiner}</p>
            {Sample && <Sample />}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to={`/projects/${project.slug}`} className={solid}>
                Full project <AiOutlineArrowRight aria-hidden="true" />
              </Link>
              <OutsideLinks project={project} />
            </div>
            <img
              src={project.cover}
              alt={`Preview of ${project.name}`}
              className="mt-7 w-full max-h-[52vh] object-contain rounded-xl border border-zinc-200 bg-white"
            />
            <h3 className={heading}>The problem</h3>
            <p className="text-zinc-700">{project.problem}</p>
            <h3 className={heading}>Design approach</h3>
            <p className="text-zinc-700">{project.pitch}</p>
            <p className="mt-6 text-[15px] font-medium text-accent-text">{project.stack.join(", ")}</p>
          </div>
        </div>
      )}
    </dialog>
  );
};

const Projects = () => {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="font-body text-zinc-900 bg-cream">
      <Navbar />
      <main className="max-w-[1240px] mx-auto px-6 pt-[76px]">
        <h1 className="sr-only">Projects</h1>
        <Spotlight onOpen={setOpen} />
        <Index onOpen={setOpen} />
      </main>
      <Footer />
      <Notes project={open} onClose={() => setOpen(null)} />
    </div>
  );
};

export default Projects;
