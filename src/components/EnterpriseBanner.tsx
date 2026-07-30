"use client";

import Image from "next/image";

interface EnterpriseBannerProps {
  onEnquireClick?: () => void;
}

export default function EnterpriseBanner({ onEnquireClick }: EnterpriseBannerProps) {
  return (
    <section className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 my-12 w-full">
      <div className="rounded-lg md:rounded-3xl bg-blue-50 flex flex-col-reverse sm:flex-row items-center justify-center sm:justify-between gap-4 sm:gap-4 md:gap-8 lg:gap-12 shadow-md overflow-visible">
        
        {/* Left Content Area */}
        <div className="sm:w-1/2 w-full sm:ml-7 flex flex-col justify-between gap-4 sm:gap-4 md:gap-8 lg:gap-10 md:ps-2 lg:ps-8 py-6 sm:py-8">
          <h1 className="text-center sm:text-left cursor-context-menu text-2xl sm:text-4xl lg:text-5xl xxl:text-6xl 2xl:text-[3.2vw] 3xl:text-[3.8rem] font-bold max-w-full sm:max-w-[350px] lg:max-w-[700px] pt-2 capitalize px-8 sm:px-0 text-slate-900 leading-tight">
            Next-Gen <span className="text-[#1A73E8]">Expertise</span> for Your<span className="text-[#1A73E8]"> Enterprise</span>
          </h1>

          <p className="font-medium md:font-normal text-sm sm:text-lg lg:text-2xl text-slate-700 max-w-full p-2 sm:p-0 w-full sm:max-w-[350px] text-center sm:text-start">
            Cultivate high-performance teams through expert learning.
          </p>

          <ul className="grid grid-cols-2 mx-auto sm:flex sm:mx-0 sm:justify-start sm:flex-wrap gap-4 text-slate-800 text-sm font-semibold">
            <li className="flex items-center gap-2 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-green-600 shrink-0">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
              <span>Tailored Solutions</span>
            </li>
            <li className="flex items-center gap-2 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="w-6 h-6 text-green-600 shrink-0">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
              <span>Industry Insights</span>
            </li>
            <li className="flex items-center gap-2 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-green-600 shrink-0">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
              <span>Expert Guidance</span>
            </li>
            <li className="flex items-center gap-2 mb-2 sm:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-green-600 shrink-0">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
              <span>Measurable Impact</span>
            </li>
          </ul>

          <div className="flex mb-6 sm:mb-0 justify-center sm:justify-start">
            <button
              onClick={onEnquireClick}
              className="w-[80%] sm:w-[170px] p-[7px] text-md font-normal text-white bg-[#1A73E8] hover:bg-blue-700 rounded-lg shadow-md transition-all cursor-pointer"
              id="enterprise-enquire-btn"
            >
              <p className="text-sm md:text-xl font-semibold">Enquire Now</p>
            </button>
          </div>
        </div>

        {/* Right Image Area */}
        <div className="flex w-full sm:w-1/2 sm:justify-end sm:items-end justify-center relative min-h-[300px] sm:min-h-[400px]">
          <Image
            src="/enterprise-banner-professionals-v2.png"
            alt="headerImage"
            width={600}
            height={500}
            className="sm:w-full sm:h-full h-[80%] w-[80%] object-contain"
            priority
          />
        </div>

      </div>
    </section>
  );
}
