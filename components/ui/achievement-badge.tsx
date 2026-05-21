"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

const achievements: Record<string, Achievement> = {
  "first-blood": { id: "first-blood", name: "First Blood", description: "Get your first correct answer", icon: "🎯", color: "#4ecdc4" },
  "streak-3": { id: "streak-3", name: "On Fire", description: "3 correct answers in a row", icon: "🔥", color: "#feca57" },
  "streak-5": { id: "streak-5", name: "Unstoppable", description: "5 correct answers in a row", icon: "⚡", color: "#ff6b6b" },
  "streak-10": { id: "streak-10", name: "Legendary", description: "10 correct answers in a row", icon: "👑", color: "#a29bfe" },
  "perfect-topic": { id: "perfect-topic", name: "Topic Master", description: "Perfect score on a topic", icon: "📚", color: "#00cec9" },
  "speed-demon": { id: "speed-demon", name: "Speed Demon", description: "Answer in under 5 seconds", icon: "⏱️", color: "#fd79a8" },
  "domain-expert": { id: "domain-expert", name: "Domain Expert", description: "Complete all questions in a domain", icon: "🎓", color: "#6c5ce7" },
};

interface AchievementBadgeProps {
  achievementId: string;
  onShow?: () => void;
}

export function AchievementBadge({ achievementId, onShow }: AchievementBadgeProps) {
  const [isVisible, setIsVisible] = useState(true);
  const achievement = achievements[achievementId];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onShow?.();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onShow]);

  if (!achievement) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          className="fixed bottom-4 right-4 z-50"
        >
          <div
            className="flex items-center gap-4 rounded-xl border-2 bg-black/90 p-4 shadow-2xl backdrop-blur"
            style={{ borderColor: achievement.color }}
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
              style={{ backgroundColor: `${achievement.color}20` }}
            >
              {achievement.icon}
            </div>
            <div>
              <p className="font-bold text-white">{achievement.name}</p>
              <p className="text-sm text-gray-300">{achievement.description}</p>
            </div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="absolute -right-1 -top-1"
            >
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: achievement.color }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}