import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import SectionHeader from "../SectionHeader/SectionHeader";
import Reveal from "../Reveal/Reveal";
import JobCard from "../JobCard/JobCard";
import jobs from "../../data/jobs";

// The jobs in src/data/jobs.js as a carousel. It looks like the photo carousel
// below it, but only moves when asked, so there is time to read each card.
const JobCarousel = () => {
  const [swiper, setSwiper] = useState(null);

  return (
    <div className="mb-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <SectionHeader eyebrow="EXPERIENCE" title="Where I've worked" />
        <div className="flex gap-2.5">
          <button
            type="button"
            aria-label="Previous job"
            onClick={() => swiper?.slidePrev()}
            className="w-12 h-12 rounded-full border border-zinc-300 bg-white text-zinc-900 flex items-center justify-center transition hover:border-zinc-900"
          >
            <AiOutlineArrowLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next job"
            onClick={() => swiper?.slideNext()}
            className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center transition hover:bg-accent"
          >
            <AiOutlineArrowRight size={18} />
          </button>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <Swiper
          className="experience-swiper"
          onSwiper={setSwiper}
          modules={[Pagination]}
          pagination={{ clickable: true }}
          rewind
          speed={700}
          spaceBetween={24}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 1.6 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {jobs.map((job) => (
            <SwiperSlide key={job.company} className="!h-auto">
              <JobCard job={job} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </div>
  );
};

export default JobCarousel;
