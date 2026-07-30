"use client";

import { useState } from "react";
import Image from "next/image";

export interface TestimonialItem {
  id: string;
  alt: string;
  logoSrc: string;
  quote: string;
}

export interface PartnerTestimonialsProps {
  titlePrefix?: string;
  titleHighlight?: string;
  subtitlePrefix?: string;
  subtitleHighlight?: string;
  testimonials?: TestimonialItem[];
  className?: string;
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "adp",
    alt: "ADP",
    logoSrc: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg",
    quote: '"We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process."',
  },
  {
    id: "bayer",
    alt: "Bayer",
    logoSrc: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg",
    quote: '"Accredian\'s commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way."',
  },
  {
    id: "reliance",
    alt: "Reliance",
    logoSrc: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png",
    quote: '"Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees."',
  },
];

export default function PartnerTestimonials({
  titlePrefix = "Testimonials from ",
  titleHighlight = "Our Partners",
  subtitlePrefix = "What ",
  subtitleHighlight = "Our Clients",
  testimonials = DEFAULT_TESTIMONIALS,
  className = "",
}: PartnerTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimonials" className={`testimonials w-full mt-16 sm:mt-20 flex flex-col items-center ${className}`}>
      
      {/* Header Title */}
      <div className="text-center mb-10 mx-2">
        <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
          {titlePrefix}<span className="text-[#1A73E8]">{titleHighlight}</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3">
          {subtitlePrefix}<span className="text-[#1A73E8]">{subtitleHighlight}</span> Are Saying
        </p>
      </div>

      {/* Cards Container Grid & Swiper Slide Layout */}
      <div className="w-full max-w-6xl px-4">
        
        {/* Testimonials Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={t.id || idx}
              className={`bg-white border border-gray-300 rounded-xl p-6 flex flex-row items-center w-full min-h-[250px] flex-grow shadow-xs hover:shadow-lg transition-all duration-300 ${
                idx === activeIndex ? "ring-2 ring-[#1A73E8]/30" : ""
              }`}
            >
              <div className="w-full flex flex-col justify-start items-start pl-2 sm:pl-4 h-full">
                
                {/* Logo container */}
                <div className="h-16 mb-4 flex items-center gap-4">
                  <Image
                    loading="lazy"
                    className="h-14 w-14 object-contain"
                    src={t.logoSrc}
                    alt={t.alt}
                    width={56}
                    height={56}
                  />
                </div>

                {/* Quote text */}
                <p className="text-neutral-600 text-base font-light leading-relaxed">
                  {t.quote}
                </p>

              </div>
            </div>
          ))}
        </div>

        {/* Swiper Pagination Bullets */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? "w-8 bg-[#1A73E8]"
                  : "w-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>

    </section>
  );
}
