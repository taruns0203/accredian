"use client";

import Image from "next/image";

export interface ClientLogoItem {
  name: string;
  src: string;
  imgClass?: string;
  mobileImgClass?: string;
}

export interface ProvenPartnershipsProps {
  titlePrefix?: string;
  titleHighlight?: string;
  subtitlePrefix?: string;
  subtitleHighlight?: string;
  logos?: ClientLogoItem[];
  className?: string;
}

const DEFAULT_CLIENT_LOGOS: ClientLogoItem[] = [
  {
    name: "Reliance",
    src: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png",
    imgClass: "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24",
    mobileImgClass: "w-14 h-14 sm:w-20 sm:h-20 object-contain",
  },
  {
    name: "HCL",
    src: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png",
    imgClass: "object-contain w-16 h-16 sm:w-24 sm:h-24 md:w-40 md:h-40",
    mobileImgClass: "w-14 h-14 sm:w-20 sm:h-20 object-contain",
  },
  {
    name: "IBM",
    src: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png",
    imgClass: "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24",
    mobileImgClass: "w-14 h-14 sm:w-20 sm:h-20 object-contain",
  },
  {
    name: "CRIF",
    src: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png",
    imgClass: "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24",
    mobileImgClass: "w-14 h-14 sm:w-20 sm:h-20 object-contain",
  },
  {
    name: "ADP",
    src: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg",
    imgClass: "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24",
    mobileImgClass: "w-14 h-14 sm:w-20 sm:h-20 object-contain",
  },
  {
    name: "Bayer",
    src: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg",
    imgClass: "object-contain w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24",
    mobileImgClass: "w-14 h-14 sm:w-20 sm:h-20 object-contain",
  },
];

export default function ProvenPartnerships({
  titlePrefix = "Our Proven ",
  titleHighlight = "Partnerships",
  subtitlePrefix = "Successful Collaborations With the ",
  subtitleHighlight = "Industry's Best",
  logos = DEFAULT_CLIENT_LOGOS,
  className = "",
}: ProvenPartnershipsProps) {
  return (
    <section id="clients" className={`mt-8 sm:mt-28 xl:px-12 px-4 text-center w-full ${className}`}>
      
      {/* Header Title */}
      <div className="text-center mx-2">
        <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
          {titlePrefix}<span className="text-[#1A73E8]">{titleHighlight}</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
          {subtitlePrefix}<span className="text-[#1A73E8]">{subtitleHighlight}</span>
        </p>
      </div>

      {/* Logos Container */}
      <div className="w-full flex justify-center items-center mt-2">
        
        {/* Desktop Grid View */}
        <ul className="hidden sm:grid grid-cols-3 md:grid-cols-6 xl:grid-cols-6 gap-6 md:gap-8 xl:gap-12">
          {logos.map((client, idx) => (
            <li key={idx} className="flex justify-center items-center sm:p-4">
              <Image
                src={client.src}
                alt={client.name}
                width={160}
                height={160}
                className={client.imgClass || "object-contain w-16 h-16 sm:w-24 sm:h-24"}
              />
            </li>
          ))}
        </ul>

        {/* Mobile View: Marquee Animation */}
        <div className="sm:hidden overflow-hidden relative w-full">
          <div className="flex mt-4 whitespace-nowrap animate-marquee">
            {[...logos, ...logos].map((client, idx) => (
              <div key={idx} className="flex justify-center items-center px-8 shrink-0">
                <Image
                  src={client.src}
                  alt={client.name}
                  width={80}
                  height={80}
                  className={client.mobileImgClass || "w-14 h-14 object-contain"}
                />
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
