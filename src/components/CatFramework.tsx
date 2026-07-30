"use client";

import Image from "next/image";

export interface CatFrameworkProps {
  titlePrefix?: string;
  titleHighlight?: string;
  subtitlePrefix?: string;
  subtitleHighlight?: string;
  imageSrc?: string;
  className?: string;
}

export default function CatFramework({
  titlePrefix = "The ",
  titleHighlight = "CAT Framework",
  subtitlePrefix = "Our Proven Approach to ",
  subtitleHighlight = "Learning Excellence",
  imageSrc = "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/catV2.svg",
  className = "",
}: CatFrameworkProps) {
  return (
    <section id="cat" className={`w-full mt-12 sm:mt-24 py-4 flex flex-col items-center ${className}`}>
      
      {/* Header Title */}
      <div className="text-center mx-2">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
          {titlePrefix}<span className="text-[#1A73E8]">{titleHighlight}</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
          {subtitlePrefix}<span className="text-[#1A73E8]">{subtitleHighlight}</span>
        </p>
      </div>

      {/* CAT Framework Infographic Image */}
      <div className="w-full flex justify-center mt-16">
        <Image
          src={imageSrc}
          alt="Our Solutions"
          width={1000}
          height={450}
          className="w-[90%] sm:w-[70%] h-auto rounded-lg"
          priority
        />
      </div>

    </section>
  );
}
