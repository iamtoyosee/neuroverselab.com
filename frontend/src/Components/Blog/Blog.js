import React, { useEffect, useRef, useState } from "react";
import Navbar from "../Navbar/navabar";
import Footer from "../Footer/Footer";
import { stories, series } from "../../data/notes";
import "./blog.css";

const number = (i) => `0${i + 1}`;
const label = "font-semibold text-[13px] uppercase tracking-[0.1em] text-accent-text";
const jumpLink = `${label} inline-flex items-center min-h-[44px] underline underline-offset-8 decoration-1 hover:text-zinc-900 transition`;

const scrollBehavior = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

const JumpLink = ({ to, className, children }) => (
  <a
    href={`#${to}`}
    className={className}
    onClick={(e) => {
      e.preventDefault();
      document.getElementById(to).scrollIntoView({ behavior: scrollBehavior() });
    }}
  >
    {children}
  </a>
);

const Stories = () => {
  const reel = useRef(null);
  const stage = useRef(null);
  const [current, setCurrent] = useState(0);

  const distance = () => reel.current.offsetHeight - stage.current.offsetHeight;

  useEffect(() => {
    const update = () => {
      if (distance() < 1) return; // stacked: nothing to switch
      const scrolled = 76 - reel.current.getBoundingClientRect().top;
      const index = Math.floor((stories.length * scrolled) / distance());
      setCurrent(Math.min(stories.length - 1, Math.max(0, index)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const show = (i) => {
    const start = reel.current.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({
      top: start + (distance() * (i + 0.5)) / stories.length,
      behavior: scrollBehavior(),
    });
  };

  return (
    <div ref={reel} className="stories">
      <div ref={stage} className="stories-stage">
        <div className="stories-frames">
          {stories.map((story, i) => (
            <div key={story.title} className={`story ${i === current ? "is-on" : ""}`}>
              <div>
                <p className={label}>
                  Featured {number(i)} / {number(stories.length - 1)}
                </p>
                <h2 className="mt-4 mb-5 font-display font-semibold text-[clamp(36px,4.8vw,66px)] leading-[1.04] tracking-[-0.03em]">
                  {story.title} <span className="text-accent-text">{story.accent}</span>
                </h2>
                <p className="max-w-[46ch] text-[18px] lg:text-[19px] leading-[1.6] text-zinc-700">
                  {story.text}
                </p>
                <JumpLink to={story.series} className={`${jumpLink} mt-5`}>
                  Explore this series
                </JumpLink>
              </div>
              <img
                src={story.image}
                alt={story.alt}
                style={{ objectPosition: story.position }}
                className="story-image rounded-2xl"
              />
            </div>
          ))}
        </div>
        <div className="stories-bar pb-7">
          <div className="flex justify-between items-center mb-3">
            <span className={label}>Scroll through the top stories</span>
            <JumpLink to="notes" className={jumpLink}>
              Skip to the series
            </JumpLink>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {stories.map((story, i) => (
              <button
                key={story.short}
                type="button"
                onClick={() => show(i)}
                aria-current={i === current ? "true" : undefined}
                className={`flex gap-3 pt-3 min-h-[44px] border-t-2 text-left text-[17px] transition ${
                  i === current
                    ? "border-accent-text text-zinc-900"
                    : "border-zinc-300 text-zinc-600 hover:border-zinc-500"
                }`}
              >
                <span className="font-semibold text-accent-text">{number(i)}</span>
                {story.short}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Credit = ({ credit }) => (
  <span className="block mt-1">
    Photo:{" "}
    <a href={credit.url} target="_blank" rel="noopener noreferrer" className="underline">
      {credit.title}
    </a>{" "}
    by {credit.author},{" "}
    <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">
      {credit.license}
    </a>
    , cropped
  </span>
);

const Series = ({ item, index }) => {
  const imageRight = index % 2 === 1;

  return (
    <section
      id={item.id}
      className={`scroll-mt-[76px] border-t border-zinc-300 py-10 lg:py-16 grid gap-8 lg:gap-[6%] items-start ${
        imageRight ? "lg:grid-cols-[54fr_40fr]" : "lg:grid-cols-[40fr_54fr]"
      }`}
    >
      <figure className={`min-w-0 lg:sticky lg:top-[106px] ${imageRight ? "lg:order-2" : ""}`}>
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={item.image}
            alt=""
            loading="lazy"
            style={{ objectPosition: item.position || "center 36%" }}
            className="block w-full h-[min(93vw,460px)] lg:h-[clamp(390px,40vw,540px)] object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#2E1065] to-transparent" />
          <h3 className="absolute left-[6%] bottom-[6%] font-display font-semibold text-white text-[clamp(44px,5vw,70px)] leading-none tracking-[-0.03em]">
            {item.name}
          </h3>
        </div>
        <figcaption className="mt-3 text-[14px] leading-relaxed text-zinc-600">
          {item.caption}
          {item.credit && <Credit credit={item.credit} />}
        </figcaption>
      </figure>
      <div className="min-w-0">
        {item.notes.map((note, i) => (
          <article
            key={note.title}
            className="grid grid-cols-[36px_1fr] lg:grid-cols-[48px_1fr] gap-2 py-7 border-b border-zinc-300 first:pt-0 last:border-0 last:pb-0"
          >
            <span className="font-display text-[24px] leading-none text-accent-text">{number(i)}</span>
            <div>
              <p className={label}>{note.label}</p>
              <h4 className="mt-2 mb-3 font-display font-semibold text-[clamp(25px,2.4vw,34px)] leading-[1.12] tracking-[-0.02em]">
                {note.title}
              </h4>
              <p className="max-w-[58ch] text-[17px] leading-[1.6] text-zinc-700">{note.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const Blog = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="font-body text-zinc-900 bg-cream">
      <Navbar />
      <main className="max-w-[1240px] mx-auto px-6 pt-[76px]">
        <h1 className="sr-only">Blog</h1>
        <Stories />
        <div
          id="notes"
          className="scroll-mt-[76px] pt-14 lg:pt-16 pb-8 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4"
        >
          <h2 className="font-display font-semibold text-[clamp(50px,6vw,84px)] leading-none tracking-[-0.03em]">
            Lab <span className="text-accent-text">notes</span>
          </h2>
          <nav aria-label="Series" className="flex flex-wrap gap-x-6">
            {series.map((item) => (
              <JumpLink
                key={item.id}
                to={item.id}
                className="inline-flex items-center min-h-[44px] text-[17px] font-medium underline-offset-4 hover:underline"
              >
                {item.name}
              </JumpLink>
            ))}
          </nav>
        </div>
        {series.map((item, i) => (
          <Series key={item.id} item={item} index={i} />
        ))}
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
