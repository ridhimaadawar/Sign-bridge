'use client';

import { motion } from 'framer-motion';
import { Camera, Brain, Volume2, BookOpen, MessageCircle, Trophy, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: "Real-time Gesture Detection",
    description: "Advanced computer vision tracks hand movements and facial expressions with high precision using MediaPipe.",
    available: true
  },
  {
    icon: Brain,
    title: "AI-Powered Recognition",
    description: "Machine learning models classify gestures with 95%+ accuracy, adapting to different signing styles.",
    available: true
  },
  {
    icon: Volume2,
    title: "Text & Speech Output",
    description: "Natural language processing converts gestures into grammatically correct sentences with speech synthesis.",
    available: true
  },
  {
    icon: BookOpen,
    title: "ASL Dictionary",
    description: "Comprehensive library of signs with detailed instructions, examples, and practice modes.",
    available: true
  },
  {
    icon: MessageCircle,
    title: "Phrase Library",
    description: "200+ common phrases organized by category for real-world communication scenarios.",
    available: true
  },
  {
    icon: Trophy,
    title: "Gamified Learning",
    description: "Earn XP, unlock achievements, defeat boss battles, and track your progress through levels.",
    available: true
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description: "Real-time visual feedback shows you exactly what gesture was detected and how to improve.",
    available: true
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "All processing happens locally in your browser. No video data is ever uploaded to any server.",
    available: true
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built with cutting-edge AI technology
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Everything you need to learn and master American Sign Language
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-gray-400">{feature.description}</p>
              {feature.available && (
                <span className="inline-block mt-3 text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
                  Available Now
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}