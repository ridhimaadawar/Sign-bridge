"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle, HelpCircle, Target, Sparkles, Loader2 } from "lucide-react";

interface GestureFeedbackProps {
  status: "idle" | "detecting" | "matched" | "incorrect" | "hint";
  gestureName?: string;
  expectedGesture?: string;
  confidence?: number;
}

export function GestureFeedback({ status, gestureName, expectedGesture, confidence = 0 }: GestureFeedbackProps) {
  const config = {
    idle: {
      icon: Target,
      text: "Show the sign to the camera",
      color: "text-muted-foreground",
      bgColor: "bg-muted/30",
    },
    detecting: {
      icon: Loader2,
      text: "Detecting your gesture...",
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    matched: {
      icon: CheckCircle2,
      text: `Correct! Great job! 🎉`,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    incorrect: {
      icon: XCircle,
      text: `Incorrect. Expected: ${expectedGesture || "the correct sign"}`,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    hint: {
      icon: HelpCircle,
      text: "Keep practicing! You can do this! 💪",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  };

  const current = config[status];
  const IconComponent = current.icon;

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={`flex items-center gap-3 rounded-xl ${current.bgColor} p-4 transition-all`}
    >
      <div className={status === "detecting" ? "animate-spin" : ""}>
        <IconComponent className={`h-5 w-5 ${current.color}`} />
      </div>
      <div className="flex-1">
        <p className={`text-sm font-medium ${current.color}`}>{current.text}</p>
        {gestureName && status !== "idle" && status !== "detecting" && (
          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs text-muted-foreground">You showed:</span>
            <span className="text-xs font-medium text-foreground">{gestureName}</span>
            {confidence > 0 && (
              <div className="flex items-center gap-1">
                <div className="h-1.5 w-12 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${confidence * 100}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{Math.round(confidence * 100)}%</span>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}