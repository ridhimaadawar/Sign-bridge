"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  RotateCcw,
  Volume2,
  Star,
} from "lucide-react";

const FEEDBACK = {
  score: 8,
  maxScore: 10,
  sessionDate: new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }),
  questionsAnswered: 5,

  summary:
    "You demonstrated strong conceptual understanding and clear communication. Your performance was above average, with solid technical explanations and confidence throughout.",

  strengths: [
    "Clear and structured answers",
    "Confident communication style",
    "Strong grasp of technical concepts",
  ],

  improvements: [
    "Include more real-world examples in answers",
    "Discuss edge cases and system limitations",
    "Maintain a steady and balanced pace while speaking",
  ],

  questions: [
    {
      q: "What is ASL and why is it important?",
      score: 9,
      feedback:
        "Excellent answer with clear explanation and relevance. Strong clarity and structure.",
    },
    {
      q: "How does MediaPipe detect hand landmarks?",
      score: 8,
      feedback:
        "Good understanding. Could be improved by mentioning model pipeline or architecture.",
    },
    {
      q: "Challenges in real-time gesture recognition?",
      score: 7,
      feedback:
        "Decent answer, but missed key constraints like latency, lighting, and hardware limitations.",
    },
    {
      q: "Handling ambiguous gestures?",
      score: 8,
      feedback:
        "Good approach. Adding a concrete fallback example would strengthen your answer.",
    },
    {
      q: "NLP pipeline for sign-to-text?",
      score: 8,
      feedback:
        "Solid explanation. Could include tokenization and preprocessing steps.",
    },
  ],

  nextSteps: [
    "Practice system design answers using real-world scenarios",
    "Use the STAR method for behavioral questions",
    "Attempt timed mock interviews to improve pacing",
  ],
};

function ScoreRing({ score, max }: { score: number; max: number }) {
  const pct = score / max;
  const r = 44;
  const circ = 2 * Math.PI * r;
  const dash = circ * pct;

  return (
    <svg width="110" height="110">
      <circle
        cx="55"
        cy="55"
        r={r}
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="8"
      />
      <circle
        cx="55"
        cy="55"
        r={r}
        fill="none"
        stroke="#10b981"
        strokeWidth="8"
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 55 55)"
      />
      <text x="55" y="52" textAnchor="middle" fontSize="22" fontWeight="600">
        {score}
      </text>
      <text x="55" y="68" textAnchor="middle" fontSize="12">
        / {max}
      </text>
    </svg>
  );
}

function StarRow({ score }: { score: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 10 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${
            i < score
              ? "fill-emerald-500 text-emerald-500"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function FeedbackPage() {
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    const text = `
    You scored ${FEEDBACK.score} out of ${FEEDBACK.maxScore}.
    Your strengths include ${FEEDBACK.strengths.join(", ")}.
    Areas to improve are ${FEEDBACK.improvements.join(", ")}.
    `;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;

    utterance.onend = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-16">
        {/* Header */}
        <div className="flex justify-between mb-10">
          <div>
            <p className="text-xs uppercase text-gray-500">
              Interview Feedback
            </p>
            <h1 className="text-3xl font-semibold">Your Results</h1>
            <p className="text-sm text-gray-500">
              {FEEDBACK.sessionDate} · {FEEDBACK.questionsAnswered} questions
            </p>
          </div>

          <Button variant="outline" onClick={speak} disabled={speaking}>
            <Volume2 className="mr-2 h-4 w-4" />
            {speaking ? "Speaking..." : "Read aloud"}
          </Button>
        </div>

        {/* Score */}
        <div className="flex items-center gap-6 border p-6 rounded-2xl mb-6">
          <ScoreRing score={FEEDBACK.score} max={FEEDBACK.maxScore} />
          <div>
            <p className="text-sm text-gray-500">Overall Score</p>
            <p className="text-4xl font-semibold">
              {Math.round(
                (FEEDBACK.score / FEEDBACK.maxScore) * 100
              )}
              %
            </p>
            <Badge className="mt-2 bg-emerald-100 text-emerald-600">
              Above Average
            </Badge>
          </div>
        </div>

        {/* Summary */}
        <div className="border p-5 rounded-2xl mb-6">
          <p className="text-sm font-medium mb-2">Summary</p>
          <p className="text-sm text-gray-600">{FEEDBACK.summary}</p>
        </div>

        {/* Strengths & Improvements */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="border p-5 rounded-2xl">
            <p className="text-green-600 text-xs font-semibold mb-3 uppercase">
              Strengths
            </p>
            {FEEDBACK.strengths.map((s) => (
              <div key={s} className="flex gap-2 text-sm mb-2">
                <CheckCircle2 className="text-green-500 w-4 h-4" />
                {s}
              </div>
            ))}
          </div>

          <div className="border p-5 rounded-2xl">
            <p className="text-amber-500 text-xs font-semibold mb-3 uppercase">
              Improvements
            </p>
            {FEEDBACK.improvements.map((s) => (
              <div key={s} className="flex gap-2 text-sm mb-2">
                <AlertCircle className="text-amber-400 w-4 h-4" />
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Questions */}
        <div className="border rounded-2xl mb-6">
          <div className="p-4 border-b font-medium">
            Question Breakdown
          </div>

          {FEEDBACK.questions.map((q, i) => (
            <div key={i} className="p-4 border-b">
              <p className="font-medium">{q.q}</p>
              <p className="text-sm text-gray-500">{q.feedback}</p>
              <StarRow score={q.score} />
            </div>
          ))}
        </div>

        {/* Next Steps */}
        <div className="border p-5 rounded-2xl mb-8 bg-blue-50">
          <p className="text-xs font-semibold uppercase mb-3 text-blue-600">
            Next Steps
          </p>
          {FEEDBACK.nextSteps.map((step, i) => (
            <p key={i} className="text-sm mb-2">
              {i + 1}. {step}
            </p>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => (window.location.href = "/")}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Try Again
          </Button>

          <Button onClick={() => (window.location.href = "/interview")}>
            Next Topic
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}