'use client';

import { motion } from 'framer-motion';
import { Camera, Scan, Brain, Mic, Trophy } from 'lucide-react';

const steps = [
  {
    icon: Camera,
    title: "1. Capture",
    description: "Webcam streams video input of your hand gestures",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Scan,
    title: "2. Detect",
    description: "MediaPipe extracts 21 hand landmarks in real-time",
    color: "from-green-500 to-teal-500"
  },
  {
    icon: Brain,
    title: "3. Recognize",
    description: "ML model classifies your gesture with 95% accuracy",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Mic,
    title: "4. Translate",
    description: "NLP converts signs into natural language sentences",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Trophy,
    title: "5. Learn & Play",
    description: "Earn XP, level up, and master ASL through games",
    color: "from-yellow-500 to-amber-500"
  }
];

export function HowItWorks() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="how-it-works" className="px-4 py-20 sm:px-6 lg:px-8 bg-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Five simple steps from gesture to understanding
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-5">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative text-center"
            >
              <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${step.color} shadow-lg`}>
                <step.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="mt-4 font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full -translate-x-1/2">
                  <div className="h-0.5 w-8 bg-gradient-to-r from-white/20 to-transparent" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => scrollToSection('game')}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition"
          >
            Try Live Demo
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}