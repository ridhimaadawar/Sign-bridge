"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Sparkles, Trophy, Star, Zap, Crown, Target } from "lucide-react";

interface CelebrationEffectsProps {
  trigger: boolean;
  type: "correct" | "streak" | "perfect" | "milestone" | "completion";
  message?: string;
  duration?: number;
}

export function CelebrationEffects({ trigger, type, message, duration = 2000 }: CelebrationEffectsProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (trigger) {
      setIsVisible(true);
      const timer = setTimeout(() => setIsVisible(false), duration);
      return () => clearTimeout(timer);
    }
  }, [trigger, duration]);

  const config = {
    correct: {
      icon: Trophy,
      color: "#4ecdc4",
      bgColor: "bg-cyan-500/20",
      borderColor: "border-cyan-500/50",
      message: message || "Correct! ✨",
    },
    streak: {
      icon: Zap,
      color: "#feca57",
      bgColor: "bg-yellow-500/20",
      borderColor: "border-yellow-500/50",
      message: message || "Streak! 🔥",
    },
    perfect: {
      icon: Crown,
      color: "#ff6b6b",
      bgColor: "bg-red-500/20",
      borderColor: "border-red-500/50",
      message: message || "Perfect Score! 👑",
    },
    milestone: {
      icon: Target,
      color: "#a29bfe",
      bgColor: "bg-purple-500/20",
      borderColor: "border-purple-500/50",
      message: message || "Milestone Unlocked! 🎯",
    },
    completion: {
      icon: Award,
      color: "#00cec9",
      bgColor: "bg-teal-500/20",
      borderColor: "border-teal-500/50",
      message: message || "Interview Complete! 🎉",
    },
  };

  const current = config[type];
  const IconComponent = current.icon;

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
      >
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black"
        />

        {/* Celebration Card */}
        <motion.div
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          exit={{ y: 50 }}
          className={`relative rounded-2xl border-2 ${current.borderColor} ${current.bgColor} backdrop-blur-xl px-8 py-6 shadow-2xl z-10`}
        >
          <div className="flex flex-col items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              <IconComponent className="h-16 w-16" style={{ color: current.color }} />
            </motion.div>
            <p className="text-2xl font-bold text-white">{current.message}</p>
          </div>
        </motion.div>

        {/* Floating Stars */}
        <ParticleEffect count={30} color={current.color} />
      </motion.div>
    </AnimatePresence>
  );
}

// Particle effect component
function ParticleEffect({ count, color }: { count: number; color: string }) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 0.5,
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ opacity: 1, scale: 0, x: "50%", y: "50%" }}
          animate={{
            opacity: 0,
            scale: [0, 1, 0],
            x: `${particle.x}%`,
            y: `${particle.y}%`,
          }}
          transition={{ duration: 1.5, delay: particle.delay, ease: "easeOut" }}
          className="absolute"
          style={{
            width: particle.size,
            height: particle.size,
            backgroundColor: color,
            borderRadius: "50%",
            boxShadow: `0 0 10px ${color}`,
          }}
        />
      ))}
    </div>
  );
}