'use client';

import { motion } from 'framer-motion';

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100/50 via-transparent to-pink-100/50" />
      
      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-6xl mb-6">🤟</div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-800 sm:text-6xl">
            Sign Language{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Bridge
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
            Break communication barriers with real-time ASL recognition.
            Learn, practice, and master sign language through our interactive game.
          </p>
          {/* Buttons removed as requested */}
        </motion.div>
      </div>
    </section>
  );
}