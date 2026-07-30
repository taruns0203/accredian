"use client";

import { useState } from "react";
import Header from "@/components/Header";
import EnterpriseBanner from "@/components/EnterpriseBanner";
import TrackRecord from "@/components/TrackRecord";
import ProvenPartnerships from "@/components/ProvenPartnerships";
import AccredianEdge from "@/components/AccredianEdge";
import DomainExpertise from "@/components/DomainExpertise";
import CourseSegmentation from "@/components/CourseSegmentation";
import WhoShouldJoin from "@/components/WhoShouldJoin";
import CatFramework from "@/components/CatFramework";
import HowWeDeliver from "@/components/HowWeDeliver";
import FaqSection from "@/components/FaqSection";
import PartnerTestimonials from "@/components/PartnerTestimonials";
import ContactCtaBanner from "@/components/ContactCtaBanner";
import Footer from "@/components/Footer";
import ContactFormModal from "@/components/ContactFormModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white" id="home">
      {/* Header Navigation */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center py-12 px-4 space-y-12">
        <EnterpriseBanner onEnquireClick={() => setIsModalOpen(true)} />
        <TrackRecord />
        <ProvenPartnerships />
        <AccredianEdge />
        <DomainExpertise />
        <CourseSegmentation />
        <WhoShouldJoin />
        <CatFramework />
        <HowWeDeliver />
        <FaqSection onEnquireClick={() => setIsModalOpen(true)} />
        <PartnerTestimonials />
        <ContactCtaBanner onContactClick={() => setIsModalOpen(true)} />
      </main>

      {/* Accredian Footer */}
      <Footer onEnquireClick={() => setIsModalOpen(true)} />

      {/* Contact & Enterprise Enquiry Modal */}
      <ContactFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
