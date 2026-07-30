"use client";

interface ContactCtaBannerProps {
  onContactClick?: () => void;
}

export default function ContactCtaBanner({ onContactClick }: ContactCtaBannerProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-12 w-full">
      <div className="relative rounded-3xl bg-[#1A73E8] p-8 sm:p-10 lg:p-12 shadow-2xl text-white overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Soft Concentric Rings Radial Background Graphic */}
        <div className="absolute -right-20 -bottom-20 w-[450px] h-[450px] rounded-full border-[60px] border-white/10 pointer-events-none" />
        <div className="absolute -right-10 -bottom-10 w-[300px] h-[300px] rounded-full border-[40px] border-white/10 pointer-events-none" />

        {/* Left Section: Headset Icon + Text */}
        <div className="flex items-center gap-5 relative z-10 text-center sm:text-left flex-col sm:flex-row">
          
          {/* Headset White Box */}
          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg shrink-0">
            <svg className="w-9 h-9 text-[#1A73E8]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
              Want to Learn More About Our Training Solutions?
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-white/90">
              Get Expert Guidance for Your Team&apos;s Success!
            </p>
          </div>

        </div>

        {/* Right Section: Contact Us Button */}
        <div className="relative z-10 shrink-0">
          <button
            onClick={onContactClick}
            className="px-8 py-3.5 bg-white hover:bg-slate-100 text-[#1A73E8] font-bold text-sm sm:text-base rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2 transform active:scale-95"
            id="contact-cta-btn"
          >
            <span>Contact Us</span>
            <span className="text-base font-bold">&gt;</span>
          </button>
        </div>

      </div>
    </section>
  );
}
