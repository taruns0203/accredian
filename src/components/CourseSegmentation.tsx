"use client";

import Image from "next/image";

interface SegmentationCard {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
}

const SEGMENTATION_CARDS: SegmentationCard[] = [
  {
    id: "program",
    title: "Program Specific",
    subtitle: "Certificate, Executive, Post Graduate Certificate",
    imageSrc: "/course-program.png",
  },
  {
    id: "industry",
    title: "Industry Specific",
    subtitle: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    imageSrc: "/course-industry.png",
  },
  {
    id: "topic",
    title: "Topic Specific",
    subtitle: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    imageSrc: "/course-topic.png",
  },
  {
    id: "level",
    title: "Level Specific",
    subtitle: "Senior Leadership, Mid-Career Professionals, Freshers",
    imageSrc: "/course-level.png",
  },
];

export default function CourseSegmentation() {
  return (
    <section id="courses" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center space-y-2 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Tailored <span className="text-[#1A73E8]">Course Segmentation</span>
          </h2>
          <p className="text-sm sm:text-base font-medium text-slate-500">
            Explore <span className="text-[#1A73E8] font-semibold">Custom-fit Courses</span> Designed to Address Every Professional Focus
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SEGMENTATION_CARDS.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-3xl border border-slate-100 shadow-lg shadow-slate-100 hover:shadow-2xl hover:border-blue-200 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col group cursor-pointer"
            >
              {/* Card Image Banner */}
              <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-slate-100">
                <Image
                  src={card.imageSrc}
                  alt={card.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Bottom Body */}
              <div className="p-6 sm:p-7 flex flex-col items-center justify-center text-center space-y-2 flex-grow bg-white">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A73E8] tracking-tight group-hover:text-blue-700 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed max-w-[220px]">
                  {card.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
