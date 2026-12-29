import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Navbar/navabar";
import Footer from "../Footer/Footer";
import Reveal from "../Reveal/Reveal";
import projects from "../../data/projects";

// The page follows the order in src/data/projects.js: the first project is the
// big one, those marked `tool` go in the last section, the rest get a color card.
const [featured, ...others] = projects;
const cards = others.filter((project) => !project.tool);
const tools = others.filter((project) => project.tool);

const LIGHT = { text: "text-zinc-900", button: "bg-zinc-900 text-white hover:bg-white hover:text-zinc-900" };
const DARK = { text: "text-white", button: "bg-white text-zinc-900 hover:bg-yellow-400" };
const ON_WHITE = { button: "bg-zinc-900 text-white hover:bg-accent" };
const colors = [
  { ...LIGHT, background: "bg-yellow-400" },
  { ...LIGHT, background: "bg-accent-light" },
  { ...DARK, background: "bg-[#2E1065]" },
  { ...LIGHT, background: "bg-orange-400" },
];
// Two cards sit side by side, so this order keeps neighbours different
const colorOrder = [0, 1, 2, 3, 1, 0];

const Links = ({ project, color }) => {
  const hasSite = project.url !== project.github;

  return (
    <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-3">
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`How ${project.title} works`}
        className={`inline-flex items-center min-h-[48px] px-5 sm:px-6 whitespace-nowrap rounded-full font-semibold text-base transition ${color.button}`}
      >
        How it works
      </Link>
      {hasSite && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title}`}
          className="inline-flex items-center min-h-[44px] whitespace-nowrap font-semibold text-base underline underline-offset-4 decoration-2 hover:no-underline"
        >
          Visit
        </a>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} on GitHub`}
        className="inline-flex items-center min-h-[44px] whitespace-nowrap font-semibold text-base underline underline-offset-4 decoration-2 hover:no-underline"
      >
        GitHub
      </a>
    </div>
  );
};

const Featured = ({ project }) => (
  <article className="group overflow-hidden rounded-[32px] bg-[#2E1065] text-white grid lg:grid-cols-[1fr_1.25fr]">
    <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
      <h2 className="font-display font-semibold text-[clamp(34px,4vw,54px)] leading-[1.05] tracking-[-0.02em]">
        {project.title}
      </h2>
      <p className="mt-5 mb-8 text-[19px] leading-[1.6] text-violet-100">
        {project.oneLiner}
      </p>
      <Links project={project} color={DARK} />
    </div>
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={-1}
      aria-hidden="true"
      className="block pl-6 sm:pl-10 lg:pl-0 lg:pt-14"
    >
      <img
        src={project.cover}
        alt=""
        className="w-full h-[240px] sm:h-[380px] lg:h-full lg:min-h-[480px] object-cover object-left-top rounded-tl-2xl transition duration-500 motion-safe:group-hover:-translate-x-2 motion-safe:group-hover:-translate-y-2"
      />
    </Link>
  </article>
);

const ColorCard = ({ project, color }) => (
  <article
    className={`group h-full overflow-hidden rounded-[32px] flex flex-col ${color.background} ${color.text}`}
  >
    <div className="p-6 sm:p-10 pb-8 flex-1">
      <h2 className="font-display font-semibold text-[clamp(28px,3vw,40px)] leading-[1.1] tracking-[-0.02em]">
        {project.title}
      </h2>
      <p className="mt-4 mb-7 text-[18px] leading-[1.6]">{project.oneLiner}</p>
      <Links project={project} color={color} />
    </div>
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={-1}
      aria-hidden="true"
      className="block px-6 sm:px-10"
    >
      <img
        src={project.cover}
        alt=""
        loading="lazy"
        className="w-full aspect-[16/10] object-cover object-left-top rounded-t-2xl transition duration-500 translate-y-3 motion-safe:group-hover:translate-y-0"
      />
    </Link>
  </article>
);

const ToolCard = ({ project }) => (
  <article className="h-full rounded-3xl bg-white p-4 pb-7 flex flex-col">
    <img
      src={project.cover}
      alt=""
      loading="lazy"
      className="w-full aspect-[16/10] object-cover object-left-top rounded-2xl"
    />
    <div className="px-3 pt-6 flex flex-col flex-1">
      <h3 className="font-display font-semibold text-[25px] leading-tight">
        {project.title}
      </h3>
      <p className="mt-2 mb-6 text-base leading-relaxed text-zinc-700">
        {project.oneLiner}
      </p>
      <div className="mt-auto">
        <Links project={project} color={ON_WHITE} />
      </div>
    </div>
  </article>
);

const Project = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="font-body text-zinc-900 bg-white">
      <Navbar />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-32 lg:pt-40 pb-20 lg:pb-28">
        <header className="px-2 sm:px-0 mb-8 lg:mb-10">
          <h1 className="font-display font-semibold text-[clamp(34px,4.4vw,56px)] leading-[1.1] tracking-[-0.02em]">
            tHiNgs I'vE bUiLt <span aria-hidden="true">🤖</span>
          </h1>
        </header>

        <Reveal>
          <Featured project={featured} />
        </Reveal>

        <div className="mt-5 sm:mt-6 grid gap-5 sm:gap-6 lg:grid-cols-2">
          {cards.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 100} className="h-full">
              <ColorCard
                project={project}
                color={colors[colorOrder[i % colorOrder.length]]}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <section className="bg-cream">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-20 lg:py-28">
          <h2 className="px-2 sm:px-0 mb-10 font-display font-semibold text-[clamp(34px,5vw,64px)] leading-[1.05] tracking-[-0.03em]">
            Small tools for the command line
          </h2>
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((project, i) => (
              <Reveal key={project.slug} delay={i * 100} className="h-full">
                <ToolCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Project;
