"use client";

interface StepCard {
  step: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const DELIVER_STEPS: StepCard[] = [
  {
    step: 1,
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 005.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
  {
    step: 2,
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h16.5m-16.5 0L12 12m8.25-9v11.25A2.25 2.25 0 0118 16.5h-2.25m3.75-13.5L12 12m0 0v9" />
      </svg>
    ),
  },
  {
    step: 3,
    title: "Flexible Program Delivery",
    description: "Deliver adaptable programs aligned with industry and organizational needs.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" />
      </svg>
    ),
  },
];

export default function HowWeDeliver() {
  return (
    <section id="how-it-works" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center space-y-2 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            How We <span className="text-[#1A73E8]">Deliver Results</span> That Matter?
          </h2>
          <p className="text-sm sm:text-base font-medium text-slate-500">
            A Structured Three-Step Approach to <span className="text-[#1A73E8] font-semibold">Skill Development</span>
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {DELIVER_STEPS.map((card) => (
            <div
              key={card.step}
              className="relative rounded-2xl bg-[#F2F7FF] border border-blue-200/80 p-8 sm:p-9 flex flex-col items-center justify-center text-center space-y-4 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden"
            >
              {/* Left & Right Side Accent Blue Pillars */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-20 bg-[#1A73E8] rounded-r-full" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-20 bg-[#1A73E8] rounded-l-full" />

              {/* Step Number Badge */}
              <div className="absolute top-4 left-4 w-7 h-7 rounded-full border border-blue-300 text-[#1A73E8] text-xs font-bold flex items-center justify-center bg-white shadow-2xs">
                {card.step}
              </div>

              {/* Center Circle Icon */}
              <div className="w-14 h-14 rounded-full bg-[#1A73E8] flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>

              {/* Title & Description */}
              <div className="space-y-2 max-w-[240px]">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-[#1D61E7] transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
