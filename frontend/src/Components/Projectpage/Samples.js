import React, { useState } from "react";

// Small things to try inside a project's window. The keys are project slugs.

const Box = ({ title, children }) => (
  <div className="mt-6 p-5 rounded-2xl bg-accent-soft">
    <p className="font-semibold text-[13px] uppercase tracking-[0.1em] text-accent-text">{title}</p>
    {children}
  </div>
);

const AuditRecord = () => {
  const [linked, setLinked] = useState(false);

  return (
    <Box title="Try a fictional audit record">
      <p className="mt-2">
        A storage policy changed using Aminat's account. Can we tell who initiated it?
      </p>
      <label className="flex items-center gap-3 min-h-[44px] my-1 cursor-pointer">
        <input
          type="checkbox"
          checked={linked}
          onChange={(e) => setLinked(e.target.checked)}
          className="w-5 h-5 shrink-0 accent-accent"
        />
        Include a verified link to an agent run
      </label>
      <p aria-live="polite" className="font-display font-semibold text-[20px] leading-snug text-accent-text">
        {linked
          ? "Agent run identified. Who approved it is still an open question."
          : "Unknown. The account alone can't tell us."}
      </p>
    </Box>
  );
};

const Ticket = () => {
  const [masked, setMasked] = useState(false);

  return (
    <Box title="Try a sample ticket">
      <p aria-live="polite" className="mt-2">
        Please contact Sam at {masked ? "[EMAIL]" : "sam@example.com"} or{" "}
        {masked ? "[PHONE]" : "202-555-0143"}.
      </p>
      <button
        type="button"
        onClick={() => setMasked(!masked)}
        className="mt-1 min-h-[44px] font-semibold underline underline-offset-8 decoration-2 decoration-accent-text hover:text-accent-text transition"
      >
        {masked ? "Show original" : "Mask personal details"}
      </button>
    </Box>
  );
};

const samples = { trailanalyzer: AuditRecord, "pii-detector": Ticket };

export default samples;
