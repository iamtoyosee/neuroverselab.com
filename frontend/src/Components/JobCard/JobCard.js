import React from "react";

// One job card in the Experience section. Data comes from src/data/jobs.js.
const JobCard = ({ job }) => {
  const { company, role, dates, summary, logo, roundLogo } = job;

  return (
    <article className="h-full bg-white border border-stone-200 rounded-3xl p-6 pb-7 flex flex-col gap-2.5">
      <div className="h-16 mb-3 flex items-center">
        {logo ? (
          <img
            src={logo}
            alt={`${company} logo`}
            className={`h-16 max-w-[180px] object-contain ${
              roundLogo ? "rounded-xl" : ""
            }`}
          />
        ) : (
          <span className="h-16 px-5 rounded-2xl border border-dashed border-zinc-400 flex items-center font-body text-sm text-zinc-600">
            {company} logo
          </span>
        )}
      </div>
      <h3 className="font-display font-semibold text-[23px]">{company}</h3>
      <p className="font-body text-base text-zinc-800">
        <span className="font-semibold">{role}</span>
        <br />
        {dates}
      </p>
      <p className="font-body text-base leading-relaxed text-zinc-600">
        {summary}
      </p>
    </article>
  );
};

export default JobCard;
