'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Lock, Trophy, Star, Flame, Award, BookOpen, ChevronRight } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  description: string;
  signs: string[];
  xpReward: number;
  requiredXp: number;
  completed: boolean;
}

const learningPath: Lesson[] = [
  { id: 'l1', title: 'Basics: Greetings', description: 'Learn how to say hello, goodbye, and basic introductions', signs: ['hello', 'goodbye'], xpReward: 50, requiredXp: 0, completed: false },
  { id: 'l2', title: 'Essential Responses', description: 'Master yes, no, maybe, and OK', signs: ['yes', 'no'], xpReward: 50, requiredXp: 50, completed: false },
  { id: 'l3', title: 'Express Yourself', description: 'Learn emotion signs like happy, sad, and love', signs: ['good', 'love'], xpReward: 75, requiredXp: 100, completed: false },
  { id: 'l4', title: 'Getting Help', description: 'Important phrases for asking and offering help', signs: ['help', 'stop'], xpReward: 75, requiredXp: 175, completed: false },
  { id: 'l5', title: 'Emergency Signs', description: 'Critical signs for emergency situations', signs: ['help', 'stop'], xpReward: 100, requiredXp: 250, completed: false },
  { id: 'l6', title: 'Job Interview Skills', description: 'Professional signs for workplace communication', signs: ['yes', 'good'], xpReward: 100, requiredXp: 350, completed: false },
  { id: 'l7', title: 'Medical Vocabulary', description: 'Essential medical and health-related signs', signs: ['help', 'doctor'], xpReward: 125, requiredXp: 450, completed: false },
  { id: 'l8', title: 'Advanced Conversations', description: 'Complex phrases and sentence building', signs: ['hello', 'yes', 'good'], xpReward: 150, requiredXp: 575, completed: false },
];

export function LearningPath() {
  const [userXp, setUserXp] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    // Load progress from localStorage
    const savedXp = localStorage.getItem('userXp');
    const savedCompleted = localStorage.getItem('completedLessons');
    if (savedXp) setUserXp(parseInt(savedXp));
    if (savedCompleted) setCompletedLessons(JSON.parse(savedCompleted));
  }, []);

  const completeLesson = (lesson: Lesson) => {
    if (userXp >= lesson.requiredXp && !completedLessons.includes(lesson.id)) {
      const newXp = userXp + lesson.xpReward;
      const newCompleted = [...completedLessons, lesson.id];
      setUserXp(newXp);
      setCompletedLessons(newCompleted);
      localStorage.setItem('userXp', newXp.toString());
      localStorage.setItem('completedLessons', JSON.stringify(newCompleted));
    }
  };

  const getNextLesson = () => {
    return learningPath.find(l => !completedLessons.includes(l.id) && userXp >= l.requiredXp);
  };

  const nextLesson = getNextLesson();
  const completionPercentage = (completedLessons.length / learningPath.length) * 100;

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">📖 Learning Path</h2>
          <p className="text-gray-300">Your structured journey to ASL fluency</p>
        </div>

        {/* Progress Overview */}
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl p-6 mb-8">
          <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-500/20 rounded-full p-3">
                <Trophy className="h-8 w-8 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Your Progress</p>
                <p className="text-2xl font-bold">{completedLessons.length}/{learningPath.length} Lessons</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-purple-500/20 rounded-full p-3">
                <Star className="h-8 w-8 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total XP</p>
                <p className="text-2xl font-bold">{userXp} XP</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-orange-500/20 rounded-full p-3">
                <Flame className="h-8 w-8 text-orange-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Next Reward</p>
                <p className="text-2xl font-bold">{nextLesson?.xpReward || 0} XP</p>
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Path Completion</span>
              <span>{Math.round(completionPercentage)}%</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500" style={{ width: `${completionPercentage}%` }} />
            </div>
          </div>
        </div>

        {/* Next Lesson Card */}
        {nextLesson && (
          <div className="bg-gradient-to-r from-green-600/20 to-teal-600/20 rounded-2xl p-6 mb-8 border border-green-500/30">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-sm text-green-400 mb-1">🎯 Recommended Next Lesson</p>
                <h3 className="text-xl font-bold">{nextLesson.title}</h3>
                <p className="text-gray-300 text-sm mt-1">{nextLesson.description}</p>
                <div className="flex gap-2 mt-2">
                  {nextLesson.signs.map(sign => (
                    <span key={sign} className="text-xs px-2 py-0.5 rounded-full bg-white/10">🤟 {sign}</span>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-400">+{nextLesson.xpReward} XP</p>
                <button
                  onClick={() => {
                    setSelectedLesson(nextLesson);
                    // Scroll to lesson details
                  }}
                  className="mt-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition flex items-center gap-2"
                >
                  Start Lesson
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lessons Timeline */}
        <div className="space-y-4">
          {learningPath.map((lesson, index) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const isLocked = userXp < lesson.requiredXp && !isCompleted;
            const isAvailable = userXp >= lesson.requiredXp && !isCompleted;
            
            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-4 rounded-xl transition-all ${
                  isCompleted ? 'bg-green-500/10 border border-green-500/30' :
                  isAvailable ? 'bg-purple-500/10 border border-purple-500/30 cursor-pointer hover:bg-purple-500/20' :
                  'bg-gray-800/30 border border-gray-700'
                }`}
              >
                {/* Timeline Connector */}
                {index < learningPath.length - 1 && (
                  <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-gray-700" />
                )}
                
                <div className="flex items-start gap-4">
                  {/* Status Icon */}
                  <div className="relative z-10">
                    {isCompleted ? (
                      <div className="bg-green-500 rounded-full p-2">
                        <CheckCircle2 className="h-6 w-6 text-white" />
                      </div>
                    ) : isLocked ? (
                      <div className="bg-gray-700 rounded-full p-2">
                        <Lock className="h-6 w-6 text-gray-400" />
                      </div>
                    ) : (
                      <div className="bg-purple-500 rounded-full p-2 animate-pulse">
                        <Circle className="h-6 w-6 text-white" />
                      </div>
                    )}
                  </div>
                  
                  {/* Lesson Content */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h3 className="font-semibold text-lg">{lesson.title}</h3>
                        <p className="text-sm text-gray-400">{lesson.description}</p>
                        <div className="flex gap-2 mt-2">
                          {lesson.signs.map(sign => (
                            <span key={sign} className="text-xs px-2 py-0.5 rounded-full bg-white/10">
                              {sign}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-yellow-400">+{lesson.xpReward} XP</p>
                        {lesson.requiredXp > 0 && (
                          <p className="text-xs text-gray-500">Requires {lesson.requiredXp} XP</p>
                        )}
                        {isCompleted && (
                          <p className="text-xs text-green-400 mt-1">✓ Completed</p>
                        )}
                        {isLocked && (
                          <p className="text-xs text-gray-500 mt-1">🔒 Locked</p>
                        )}
                      </div>
                    </div>
                    
                    {/* Action Button */}
                    {isAvailable && !isCompleted && (
                      <button
                        onClick={() => completeLesson(lesson)}
                        className="mt-3 px-4 py-1.5 bg-purple-500 hover:bg-purple-600 rounded-lg transition text-sm flex items-center gap-2"
                      >
                        <Award className="h-4 w-4" />
                        Complete Lesson
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Completion Certificate */}
        {completedLessons.length === learningPath.length && (
          <div className="mt-8 text-center p-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl border border-yellow-500/30">
            <Award className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">🏆 ASL Master!</h3>
            <p className="text-gray-300">Congratulations! You've completed all lessons in the learning path!</p>
            <button className="mt-4 px-6 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-lg transition">
              Download Certificate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}