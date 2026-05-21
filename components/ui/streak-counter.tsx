"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Award, TrendingUp } from "lucide-react";

interface StreakCounterProps {
  streak: number;
  bestStreak: number;
  onStreakMilestone?: (streak: number) => void;
}

export function StreakCounter({ streak, bestStreak, onStreakMilestone }: StreakCounterProps) {
  const [showMilestone, setShowMilestone] = useState(false);
  const [milestoneMessage, setMilestoneMessage] = useState("");

  useEffect(() => {
    if (streak > 0 && streak % 5 === 0 && streak !== 0) {
      setMilestoneMessage(`${streak} in a row! 🔥`);
      setShowMilestone(true);
      onStreakMilestone?.(streak);
      setTimeout(() => setShowMilestone(false), 2000);
    }
  }, [streak, onStreakMilestone]);

  const getStreakColor = () => {
    if (streak >= 10) return "from-red-500 to-orange-500";
    if (streak >= 5) return "from-orange-500 to-yellow-500";
    if (streak >= 3) return "from-yellow-500 to-amber-500";
    return "from-gray-500 to-gray-400";
  };

  const getStreakIcon = () => {
    if (streak >= 10) return <Award className="h-5 w-5" />;
    if (streak >= 5) return <TrendingUp className="h-5 w-5" />;
    return <Flame className="h-5 w-5" />;
  };

  return (
    <div className="relative">
      <motion.div
        animate={{ scale: streak > 0 ? [1, 1.05, 1] : 1 }}
        transition={{ duration: 0.3 }}
        className={`flex items-center gap-3 rounded-xl bg-gradient-to-r ${getStreakColor()} bg-opacity-20 p-3 min-w-[120px]`}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20">
          {getStreakIcon()}
        </div>
        <div>
          <p className="text-2xl font-bold text-white">{streak}</p>
          <p className="text-xs text-white/80">Streak</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-xs text-white/80">Best</p>
          <p className="text-xl font-bold text-white">{bestStreak}</p>
        </div>
      </motion.div>

      <AnimatePresence>
        {showMilestone && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute -right-4 -top-12 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 shadow-lg whitespace-nowrap"
          >
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-white" />
              <span className="text-sm font-bold text-white">{milestoneMessage}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}