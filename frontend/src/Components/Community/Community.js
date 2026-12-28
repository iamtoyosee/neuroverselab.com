import React, { useRef, useState } from "react";
import {
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
  AiOutlineCaretRight,
  AiOutlinePause,
} from "react-icons/ai";
import SectionHeader from "../SectionHeader/SectionHeader";
import Reveal from "../Reveal/Reveal";
import communities from "../../data/communities";
import "./community.css";

const CommunityList = ({ hidden }) => (
  <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
    {communities.map(({ name, role, logo }) => (
      <li key={name} className="flex items-center gap-4 pr-16 md:pr-24">
        {logo && (
          <img src={logo} alt="" className="h-14 w-auto max-w-none shrink-0" />
        )}
        <div>
          <p className="font-display font-semibold text-[23px] leading-tight">
            {name}
          </p>
          <p className="font-body text-base text-zinc-600">{role}</p>
        </div>
      </li>
    ))}
  </ul>
);

// A moving row of the communities listed in src/data/communities.js.
const Community = () => {
  const [paused, setPaused] = useState(false);
  const row = useRef(null);
  const move = (direction) =>
    row.current.scrollBy({ left: direction * 360 });

  return (
    <section id="community">
      <div className="max-w-[1240px] mx-auto px-6 pt-24 pb-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="COMMUNITY"
            title="Communities I've been part of"
          />
          <button
            type="button"
            aria-label={paused ? "Play the moving row" : "Pause the moving row"}
            onClick={() => setPaused(!paused)}
            className="community-pause w-12 h-12 rounded-full border border-zinc-300 bg-white text-zinc-900 flex items-center justify-center transition hover:border-zinc-900"
          >
            {paused ? (
              <AiOutlineCaretRight size={18} />
            ) : (
              <AiOutlinePause size={18} />
            )}
          </button>
          {/* Shown instead of the pause button when animations are turned off */}
          <div className="community-arrows gap-2.5">
            <button
              type="button"
              aria-label="Previous communities"
              onClick={() => move(-1)}
              className="w-12 h-12 rounded-full border border-zinc-300 bg-white text-zinc-900 flex items-center justify-center transition hover:border-zinc-900"
            >
              <AiOutlineArrowLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next communities"
              onClick={() => move(1)}
              className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center transition hover:bg-accent"
            >
              <AiOutlineArrowRight size={18} />
            </button>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div ref={row} className="community-row">
            <div className={`community-track ${paused ? "is-paused" : ""}`}>
              <CommunityList />
              <CommunityList hidden />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Community;
