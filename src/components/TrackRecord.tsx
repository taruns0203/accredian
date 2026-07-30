"use client";

export interface StatItem {
  id?: string;
  stat: string;
  label: string;
}

export interface TrackRecordProps {
  titlePrefix?: string;
  titleHighlight?: string;
  subtitlePrefix?: string;
  subtitleHighlight?: string;
  items?: StatItem[];
  className?: string;
}

const DEFAULT_STATS: StatItem[] = [
  {
    id: "1",
    stat: "10K+",
    label: "Professionals trained for exceptional career success",
  },
  {
    id: "2",
    stat: "200+",
    label: "Sessions delivered with unmatched learning excellence",
  },
  {
    id: "3",
    stat: "5K+",
    label: "Active learners engaged in dynamic courses",
  },
];

export default function TrackRecord({
  titlePrefix = "Our ",
  titleHighlight = "Track Record",
  subtitlePrefix = "The Numbers Behind ",
  subtitleHighlight = "Our Success",
  items = DEFAULT_STATS,
  className = "",
}: TrackRecordProps) {
  return (
    <section id="stats" className={`py-16 sm:py-20 bg-white w-full ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 leading-10">
            {titlePrefix}<span className="text-[#1A73E8]">{titleHighlight}</span>
          </h2>
          <p className="text-sm sm:text-base font-medium text-slate-500">
            {subtitlePrefix}<span className="text-[#1A73E8] font-semibold">{subtitleHighlight}</span>
          </p>
        </div>

        {/* 3 Column Grid Section */}
        <div className="w-full flex justify-center p-4 text-center">
          <div>
            
            {/* Desktop View */}
            <div className="hidden sm:flex justify-start p-4 gap-10 rounded-xl">
              {items.map((item, idx) => {
                const isLast = idx === items.length - 1;
                return (
                  <div
                    key={item.id || idx}
                    className={`flex flex-col justify-start gap-4 items-center ${
                      isLast ? "border-r-0 pr-4" : "border-r-2 border-slate-200 pr-4"
                    }`}
                  >
                    <div className="text-2xl text-[#1A73E8] font-semibold w-24 h-15 bg-blue-100 p-2 rounded-full flex items-center justify-center">
                      <h2>{item.stat}</h2>
                    </div>
                    <div>
                      <p className="max-w-[300px] text-slate-800 font-medium">
                        {item.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile View */}
            <div className="sm:hidden grid grid-cols-1 p-4 gap-10 rounded-xl">
              {items.map((item, idx) => {
                const isLast = idx === items.length - 1;
                return (
                  <div
                    key={item.id || idx}
                    className={`flex justify-start items-center text-left gap-4 ${
                      isLast ? "border-b-0 pr-4" : "border-b-2 border-slate-200 pb-4"
                    }`}
                  >
                    <div className="flex justify-center items-center text-[#1A73E8] text-center font-semibold w-full max-w-[70px] bg-blue-100 p-2 rounded-full">
                      <h2 className="text-md md:text-2xl">{item.stat}</h2>
                    </div>
                    <div>
                      <p className="text-md md:text-2xl text-slate-800 font-medium">
                        {item.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
