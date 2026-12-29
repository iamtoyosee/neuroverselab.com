import React from "react"
import SectionHeader from "../SectionHeader/SectionHeader"
import Reveal from "../Reveal/Reveal";
import Navbar from "../Navbar/navabar";
import Me from "../../../src/assets/aminat.jpg";
import { useEffect } from "react";
import Cert1 from "../../assets/isc2-cc.png";
import Cert2 from "../../assets/ccnp_security.png";
import Cert3 from "../../assets/ccna_600.png";
import Cert4 from "../../assets/aws saa.png";
import Cert5 from "../../assets/aws-dva.png";
import Cert6 from "../../assets/NSE-4-badge-2.png";
import Cert7 from "../../assets/awssec.png";
import { ButtonBox } from "../Button/button";


const certs = [
  { src: Cert1, name: "ISC2 Certified in Cybersecurity (CC)" },
  { src: Cert7, name: "AWS Certified Security - Specialty" },
  { src: Cert2, name: "CCNP Security" },
  { src: Cert3, name: "CCNA" },
  { src: Cert4, name: "AWS Solutions Architect Associate" },
  { src: Cert5, name: "AWS Developer Associate" },
  { src: Cert6, name: "Fortinet NSE 4" },
];

const Cert = () => {



  return (
    <section>
      <div className="max-w-[1240px] mx-auto px-6 py-24 text-center">
        <Reveal>
          <SectionHeader eyebrow="CERTIFICATIONS" title="Certifications & qualifications" center className="mb-14" />
        </Reveal>
        <Reveal delay={100}>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-10">
            {certs.map(({ src, name }) => (
              <div key={name} className="w-[calc(50%-8px)] sm:w-[calc(33%-16px)] lg:w-[calc(14.28%-14px)] flex items-center justify-center">
                <img src={src} alt={name} className="h-[120px] md:h-[140px] w-auto max-w-full object-contain" />
              </div>
            ))}
          </div>
          <div className="mt-14">
            <p className="font-display font-semibold text-[23px] leading-tight">AWS All Builders Welcome Grant</p>
            <p className="mt-1 font-body text-base text-zinc-600">Four-time recipient</p>
          </div>
        </Reveal>
        <a
          href="https://www.credly.com/users/aminat-usman/badges"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center min-h-[48px] px-6 rounded-full border border-zinc-300 font-body font-semibold text-base transition hover:border-zinc-900"
        >
          View Certificates
        </a>
      </div>
    </section>
  );
};

export default Cert;
