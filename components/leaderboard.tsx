'use client';

import { useState, useEffect } from 'react';
import { Trophy, Medal, Star, Crown, TrendingUp, Calendar } from 'lucide-react';

interface ScoreEntry {
  id: string;
  name: string;
  score: number;
  level: number;
  date: string;
  streak: number;
}

export function Leaderboard() {
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [playerName, setPlayerName] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [filter, setFilter] = useState<'all' | 'today' | 'week'>('all');

  // Load scores from localStorage
  useEffect(() => {
    const savedScores = localStorage.getItem('leaderboardScores');
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
    
    // Get current game stats
    const gameScore = localStorage.getItem('gameScore');
    const gameLevel = localStorage.getItem('gameLevel');
    const gameStreak = localStorage.getItem('gameStreak');
    
    if (gameScore) setCurrentScore(parseInt(gameScore));
    if (gameLevel) setCurrentLevel(parseInt(gameLevel));
    if (gameStreak) setCurrentStreak(parseInt(gameStreak));
  }, []);

  const saveScore = () => {
    if (!playerName.trim()) {
      setShowNameInput(true);
      return;
    }
    
    const newEntry: ScoreEntry = {
      id: Date.now().toString(),
      name: playerName,
      score: currentScore,
      level: currentLevel,
      date: new Date().toISOString(),
      streak: currentStreak,
    };
    
    const updatedScores = [...scores, newEntry].sort((a, b) => b.score - a.score).slice(0, 50);
    setScores(updatedScores);
    localStorage.setItem('leaderboardScores', JSON.stringify(updatedScores));
    setShowNameInput(false);
  };

  const getFilteredScores = () => {
    const now = new Date();
    const today = now.toDateString();
    const weekAgo = new Date(now.setDate(now.getDate() - 7));
  
    // Add this right after the component starts, before the return
// Dummy data for leaderboard
const dummyLeaderboardData: ScoreEntry[] = [
  { id: '1', name: '🌟 Sarah (You)', score: 2840, level: 12, date: new Date().toISOString(), streak: 7 },
  { id: '2', name: '🔥 AlexMaster', score: 2150, level: 9, date: new Date().toISOString(), streak: 5 },
  { id: '3', name: '🤟 DeafLeader', score: 1980, level: 8, date: new Date().toISOString(), streak: 4 },
  { id: '4', name: '🖐️ SignWizard', score: 1750, level: 7, date: new Date().toISOString(), streak: 3 },
  { id: '5', name: '👋 HandHero', score: 1520, level: 6, date: new Date().toISOString(), streak: 3 },
  { id: '6', name: '✨ GraceSigner', score: 1340, level: 5, date: new Date().toISOString(), streak: 2 },
  { id: '7', name: '💪 StrongHands', score: 1210, level: 5, date: new Date().toISOString(), streak: 2 },
  { id: '8', name: '📚 ASLStudent', score: 980, level: 4, date: new Date().toISOString(), streak: 1 },
  { id: '9', name: '🎯 FingerSpeller', score: 850, level: 3, date: new Date().toISOString(), streak: 1 },
  { id: '10', name: '🌟 NewLearner', score: 620, level: 2, date: new Date().toISOString(), streak: 0 },
];

// In the useEffect that loads scores, add this:
useEffect(() => {
  const savedScores = localStorage.getItem('leaderboardScores');
  if (savedScores) {
    setScores(JSON.parse(savedScores));
  } else {
    // Initialize with dummy data
    setScores(dummyLeaderboardData);
    localStorage.setItem('leaderboardScores', JSON.stringify(dummyLeaderboardData));
  }
  // ... rest of existing code
}, []);

    return scores.filter(entry => {
      if (filter === 'today') {
        return new Date(entry.date).toDateString() === today;
      }
      if (filter === 'week') {
        return new Date(entry.date) >= weekAgo;
      }
      return true;
    });
  };

  const getMedalIcon = (index: number) => {
    if (index === 0) return <Crown className="h-5 w-5 text-yellow-500" />;
    if (index === 1) return <Medal className="h-5 w-5 text-gray-400" />;
    if (index === 2) return <Medal className="h-5 w-5 text-amber-600" />;
    return <span className="w-5 text-center text-gray-500">{index + 1}</span>;
  };

  const filteredScores = getFilteredScores();
  const userBest = scores.reduce((best, entry) => Math.max(best, entry.score), 0);
  const averageScore = scores.length > 0 ? Math.round(scores.reduce((sum, e) => sum + e.score, 0) / scores.length) : 0;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Trophy className="h-8 w-8" />
          <h2 className="text-2xl font-bold">Leaderboard</h2>
        </div>
        <p className="text-purple-100 text-sm">Top scorers from the ASL learning community</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50 border-b border-gray-100">
        <div className="text-center">
          <p className="text-2xl font-bold text-purple-600">{userBest}</p>
          <p className="text-xs text-gray-500">Highest Score</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-purple-600">{averageScore}</p>
          <p className="text-xs text-gray-500">Average Score</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-purple-600">{scores.length}</p>
          <p className="text-xs text-gray-500">Players</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 px-6 pt-4 border-b border-gray-100">
        {[
          { id: 'all', label: 'All Time' },
          { id: 'today', label: 'Today' },
          { id: 'week', label: 'This Week' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition ${
              filter === tab.id
                ? 'bg-purple-50 text-purple-600 border-b-2 border-purple-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Leaderboard List */}
      <div className="p-4 max-h-[400px] overflow-y-auto">
        {filteredScores.length === 0 ? (
          <div className="text-center py-12">
            <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No scores yet</p>
            <p className="text-sm text-gray-400 mt-1">Play the game to appear on leaderboard!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredScores.map((entry, index) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between p-3 rounded-xl transition ${
                  index < 3 ? 'bg-gradient-to-r from-yellow-50 to-amber-50' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 text-center">{getMedalIcon(index)}</div>
                  <div>
                    <p className="font-medium text-gray-800">{entry.name}</p>
                    <p className="text-xs text-gray-400">{new Date(entry.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold text-purple-600">{entry.score}</p>
                    <p className="text-xs text-gray-400">Level {entry.level}</p>
                  </div>
                  {entry.streak > 0 && (
                    <div className="flex items-center gap-1 text-orange-500">
                      <TrendingUp className="h-3 w-3" />
                      <span className="text-xs">{entry.streak}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Save Score Section */}
      <div className="p-6 bg-gray-50 border-t border-gray-100">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="font-semibold text-gray-800">Your Current Score: {currentScore}</p>
            <p className="text-sm text-gray-500">Level {currentLevel} · {currentStreak} streak</p>
          </div>
          
          {showNameInput ? (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-purple-400"
                autoFocus
              />
              <button
                onClick={saveScore}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg text-sm font-medium hover:bg-purple-600 transition"
              >
                Save Score
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowNameInput(true)}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition"
            >
              Save Your Score
            </button>
          )}
        </div>
      </div>
    </div>
  );
}