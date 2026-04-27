'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import EmailModal from '@/components/EmailModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero onOpenModal={openModal} />
      <Problem />
      <Solution onOpenModal={openModal} />
      <Features />
      <HowItWorks />
      <Pricing onOpenModal={openModal} />
      <FAQ />
      <CTA onOpenModal={openModal} />
      <Footer />
      <EmailModal isOpen={isModalOpen} onClose={closeModal} />
    </main>
  );
}