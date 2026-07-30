"use client";

import Image from "next/image";

export interface AccredianEdgeProps {
  titlePrefix?: string;
  titleHighlight?: string;
  subtitlePrefix?: string;
  subtitleHighlight?: string;
  desktopImageSrc?: string;
  mobileImageSrc?: string;
  className?: string;
}

export default function AccredianEdge({
  titlePrefix = "The ",
  titleHighlight = "Accredian Edge",
  subtitlePrefix = "Key Aspects of ",
  subtitleHighlight = "Our Strategic Training",
  desktopImageSrc = "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/accredian-edge-usp-v3.svg",
  mobileImageSrc = "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/accredian-edge-usp-mobile.svg",
  className = "",
}: AccredianEdgeProps) {
  return (
    <section id="accredianEdge" className={`mt-12 px-4 md:px-8 xl:px-12 w-full ${className}`}>
      
      {/* Header Title */}
      <div className="text-center pb-8 mx-2">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
          {titlePrefix}<span className="text-[#1A73E8]">{titleHighlight}</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto mx-1">
          {subtitlePrefix}<span className="text-[#1A73E8]">{subtitleHighlight}</span>
        </p>
      </div>

      {/* Desktop Image View */}
      <div className="w-full hidden sm:flex justify-center items-center mb-8">
        <div className="w-full max-w-4xl lg:max-w-5xl">
          <Image
            src={desktopImageSrc}
            alt="Our Solutions"
            width={1000}
            height={500}
            className="w-full h-auto rounded-lg mx-auto"
            priority
          />
        </div>
      </div>

      {/* Mobile Image View */}
      <div className="flex sm:hidden w-full justify-center items-center mb-8">
        <div className="w-[85%] max-w-md">
          <Image
            src={mobileImageSrc}
            alt="Our Solutions"
            width={500}
            height={650}
            className="w-full h-auto rounded-lg mx-auto"
            priority
          />
        </div>
      </div>

    </section>
  );
}
