'use client';

import { useState, useEffect } from 'react';
import { Calendar, CheckCircle, Circle, Star, Flame, Gift, Clock, Trophy, Zap } from 'lucide-react';

interface Challenge {
  id: string;
  title: string;
  description: string;
  requiredGesture: string;
  points: number;
  completed: boolean;
  completedDate?: string;
}

const dailyChallenges: Challenge[] = [
  { id: '1', title: 'Greet Someone', description: 'Sign "Hello" to start a conversation', requiredGesture: 'hello', points: 50, completed: false },
  { id: '2', title: 'Express Gratitude', description: 'Sign "Thank You" to show appreciation', requiredGesture: 'thank_you', points: 50, completed: false },
  { id: '3', title: 'Ask for Help', description: 'Sign "Help" to request assistance', requiredGesture: 'help', points: 75, completed: false },
  { id: '4', title: 'Show Love', description: 'Sign "Love" to express affection', requiredGesture: 'love', points: 75, completed: false },
  { id: '5', title: 'Be Polite', description: 'Sign "Please" to make a request', requiredGesture: 'please', points: 50, completed: false },
];

export function DailyChallenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [streak, setStreak] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState('');

  // Load challenges on mount
  useEffect(() => {
    const today = new Date().toDateString();
    const savedReset = localStorage.getItem('challengeReset');
    const savedChallenges = localStorage.getItem('dailyChallenges');
    const savedStreak = localStorage.getItem('challengeStreak');
    const savedPoints = localStorage.getItem('challengePoints');
    
    if (savedReset !== today) {
      // Reset challenges for new day
      const resetChallenges = dailyChallenges.map(c => ({ ...c, completed: false, completedDate: undefined }));
      setChallenges(resetChallenges);
      localStorage.setItem('dailyChallenges', JSON.stringify(resetChallenges));
      localStorage.setItem('challengeReset', today);
      
      if (savedStreak) {
        setStreak(parseInt(savedStreak));
      } else {
        setStreak(5);
        localStorage.setItem('challengeStreak', '5');
      }
      
      if (savedPoints) {
        setTotalPoints(parseInt(savedPoints));
      } else {
        setTotalPoints(250);
        localStorage.setItem('challengePoints', '250');
      }
    } else if (savedChallenges) {
      setChallenges(JSON.parse(savedChallenges));
      if (savedStreak) setStreak(parseInt(savedStreak));
      if (savedPoints) setTotalPoints(parseInt(savedPoints));
    } else {
      // Initial load - mark first 3 as completed for demo
      const demoChallenges = dailyChallenges.map((c, i) => ({
        ...c,
        completed: i < 3,
        completedDate: i < 3 ? new Date().toISOString() : undefined
      }));
      setChallenges(demoChallenges);
      localStorage.setItem('dailyChallenges', JSON.stringify(demoChallenges));
      setStreak(5);
      setTotalPoints(250);
      localStorage.setItem('challengeStreak', '5');
      localStorage.setItem('challengePoints', '250');
      localStorage.setItem('challengeReset', today);
    }
  }, []);

  const completeChallenge = (challengeId: string) => {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge || challenge.completed) return;
    
    // Mark as completed
    const updatedChallenges = challenges.map(c =>
      c.id === challengeId 
        ? { ...c, completed: true, completedDate: new Date().toISOString() }
        : c
    );
    
    setChallenges(updatedChallenges);
    localStorage.setItem('dailyChallenges', JSON.stringify(updatedChallenges));
    
    // Update points
    const newPoints = totalPoints + challenge.points;
    setTotalPoints(newPoints);
    localStorage.setItem('challengePoints', newPoints.toString());
    
    // Show celebration
    setCelebrationMessage(`🎉 +${challenge.points} points! Great job! 🎉`);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 3000);
    
    // Check if all challenges are now completed
    const allCompleted = updatedChallenges.every(c => c.completed);
    if (allCompleted) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem('challengeStreak', newStreak.toString());
      setCelebrationMessage(`🏆 AMAZING! All challenges complete! +1 Day Streak! 🏆`);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 4000);
    }
    
    // Also add to game score
    const currentGameScore = localStorage.getItem('gameScore');
    if (currentGameScore) {
      const newScore = parseInt(currentGameScore) + challenge.points;
      localStorage.setItem('gameScore', newScore.toString());
    }
  };

  const completedCount = challenges.filter(c => c.completed).length;
  const progress = challenges.length > 0 ? (completedCount / challenges.length) * 100 : 0;

  return (
    <div id="challenges" className="w-full max-w-4xl mx-auto p-6 scroll-mt-24">
      {/* Celebration Toast */}
      {showCelebration && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-full shadow-lg text-lg font-bold">
            {celebrationMessage}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-teal-500 px-6 py-6 text-white">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8" />
              <div>
                <h2 className="text-2xl font-bold">Daily Challenges</h2>
                <p className="text-green-100 text-sm">Complete challenges to earn points and streaks</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center bg-white/20 rounded-xl px-4 py-2">
                <Flame className="h-5 w-5 mx-auto mb-1" />
                <p className="text-xl font-bold">{streak}</p>
                <p className="text-xs">Day Streak</p>
              </div>
              <div className="text-center bg-white/20 rounded-xl px-4 py-2">
                <Star className="h-5 w-5 mx-auto mb-1" />
                <p className="text-xl font-bold">{totalPoints}</p>
                <p className="text-xs">Total Points</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="p-6 pb-0">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Today's Progress</span>
            <span className="text-gray-600">{completedCount}/{challenges.length} Complete</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-500 to-teal-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Challenges List */}
        <div className="p-6 space-y-3">
          {challenges.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Loading challenges...</p>
            </div>
          ) : (
            challenges.map((challenge) => (
              <div
                key={challenge.id}
                className={`flex items-center justify-between p-4 rounded-xl transition ${
                  challenge.completed ? 'bg-green-50 border border-green-200' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-3 flex-1">
                  {challenge.completed ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : (
                    <Circle className="h-6 w-6 text-gray-300" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{challenge.title}</p>
                    <p className="text-sm text-gray-500">{challenge.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-600">
                        Sign: {challenge.requiredGesture}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-600">
                        +{challenge.points} points
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  {!challenge.completed ? (
                    <button
                      onClick={() => completeChallenge(challenge.id)}
                      className="px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition flex items-center gap-2"
                    >
                      <Zap className="h-4 w-4" />
                      Complete Task
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 text-green-500">
                      <CheckCircle className="h-5 w-5" />
                      <span className="text-sm font-medium">Done!</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Daily Bonus */}
        {completedCount === challenges.length && challenges.length > 0 && (
          <div className="m-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200">
            <div className="flex items-center gap-3">
              <Gift className="h-8 w-8 text-amber-500" />
              <div className="flex-1">
                <p className="font-semibold text-amber-700">🎊 Daily Bonus Unlocked! 🎊</p>
                <p className="text-sm text-amber-600">All challenges complete! Come back tomorrow for new challenges!</p>
              </div>
              <Flame className="h-6 w-6 text-orange-500" />
            </div>
          </div>
        )}

        {/* Info Banner */}
        <div className="p-4 bg-blue-50 border-t border-blue-100 text-center">
          <p className="text-xs text-blue-600">
            💡 Click "Complete Task" when you've successfully performed the sign! Each task gives you points and helps build your streak.
          </p>
        </div>
      </div>
    </div>
  );
}