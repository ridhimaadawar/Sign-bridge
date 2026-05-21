'use client';

import { useState, useEffect } from 'react';
import { User, Award, Trophy, Star, Calendar, Edit2, Save, X, CheckCircle, Flame, Target, Clock, Zap } from 'lucide-react';

interface UserProfile {
  name: string;
  avatar: string;
  joinDate: string;
  totalScore: number;
  totalXP: number;
  level: number;
  bestStreak: number;
  favoriteGesture: string;
  gamesPlayed: number;
  accuracy: number;
}

export function UserProfile() {
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Learner',
    avatar: '🤟',
    joinDate: new Date().toISOString(),
    totalScore: 0,
    totalXP: 0,
    level: 1,
    bestStreak: 0,
    favoriteGesture: 'hello',
    gamesPlayed: 0,
    accuracy: 0,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');

  // Update the useEffect in UserProfile component:
useEffect(() => {
  // Load profile from localStorage
  const savedProfile = localStorage.getItem('userProfile');
  const gameScore = localStorage.getItem('gameScore');
  const gameXp = localStorage.getItem('gameXp');
  const gameLevel = localStorage.getItem('gameLevel');
  const gameStreak = localStorage.getItem('bestStreak');
  const gamesPlayed = localStorage.getItem('gamesPlayed');
  
  if (savedProfile) {
    const parsed = JSON.parse(savedProfile);
    setProfile({
      ...parsed,
      totalScore: gameScore ? parseInt(gameScore) : (parsed.totalScore || 2840),
      totalXP: gameXp ? parseInt(gameXp) : (parsed.totalXP || 1250),
      level: gameLevel ? parseInt(gameLevel) : (parsed.level || 12),
      bestStreak: gameStreak ? parseInt(gameStreak) : (parsed.bestStreak || 7),
      gamesPlayed: gamesPlayed ? parseInt(gamesPlayed) : (parsed.gamesPlayed || 15),
      accuracy: parsed.accuracy || 78,
    });
  } else {
    // Set dummy profile data
    const dummyProfile = {
      name: 'Sarah',
      avatar: '🌟',
      joinDate: '2024-01-15T00:00:00.000Z',
      totalScore: 2840,
      totalXP: 1250,
      level: 12,
      bestStreak: 7,
      favoriteGesture: 'love',
      gamesPlayed: 15,
      accuracy: 78,
    };
    setProfile(dummyProfile);
    localStorage.setItem('userProfile', JSON.stringify(dummyProfile));
  }
  
  // Set game stats if not set
  if (!gameScore) localStorage.setItem('gameScore', '2840');
  if (!gameXp) localStorage.setItem('gameXp', '1250');
  if (!gameLevel) localStorage.setItem('gameLevel', '12');
  if (!gameStreak) localStorage.setItem('bestStreak', '7');
  if (!gamesPlayed) localStorage.setItem('gamesPlayed', '15');
}, []);

  useEffect(() => {
    // Load profile from localStorage
    const savedProfile = localStorage.getItem('userProfile');
    const gameScore = localStorage.getItem('gameScore');
    const gameXp = localStorage.getItem('gameXp');
    const gameLevel = localStorage.getItem('gameLevel');
    const gameStreak = localStorage.getItem('bestStreak');
    const gamesPlayed = localStorage.getItem('gamesPlayed');
    
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile({
        ...parsed,
        totalScore: gameScore ? parseInt(gameScore) : parsed.totalScore,
        totalXP: gameXp ? parseInt(gameXp) : parsed.totalXP,
        level: gameLevel ? parseInt(gameLevel) : parsed.level,
        bestStreak: gameStreak ? parseInt(gameStreak) : parsed.bestStreak,
        gamesPlayed: gamesPlayed ? parseInt(gamesPlayed) : parsed.gamesPlayed,
      });
    } else if (gameScore || gameXp || gameLevel) {
      setProfile(prev => ({
        ...prev,
        totalScore: gameScore ? parseInt(gameScore) : 0,
        totalXP: gameXp ? parseInt(gameXp) : 0,
        level: gameLevel ? parseInt(gameLevel) : 1,
        bestStreak: gameStreak ? parseInt(gameStreak) : 0,
        gamesPlayed: gamesPlayed ? parseInt(gamesPlayed) : 0,
      }));
    }
  }, []);

  const saveProfile = () => {
    if (editName.trim()) {
      const updated = { ...profile, name: editName };
      setProfile(updated);
      localStorage.setItem('userProfile', JSON.stringify(updated));
    }
    setIsEditing(false);
  };

  const achievements = [
    { name: 'First Steps', description: 'Complete first lesson', achieved: profile.totalXP > 0, icon: '🎯', color: 'bg-green-100 text-green-700' },
    { name: 'Streak Master', description: 'Reach 5-day streak', achieved: profile.bestStreak >= 5, icon: '🔥', color: 'bg-orange-100 text-orange-700' },
    { name: 'Score Hero', description: 'Score over 500 points', achieved: profile.totalScore >= 500, icon: '🏆', color: 'bg-yellow-100 text-yellow-700' },
    { name: 'Level 10', description: 'Reach level 10', achieved: profile.level >= 10, icon: '⭐', color: 'bg-purple-100 text-purple-700' },
    { name: 'Dedicated Learner', description: 'Play 10 games', achieved: profile.gamesPlayed >= 10, icon: '📚', color: 'bg-blue-100 text-blue-700' },
    { name: 'Perfect Accuracy', description: 'Achieve 100% accuracy', achieved: profile.accuracy >= 100, icon: '🎯', color: 'bg-emerald-100 text-emerald-700' },
  ];

  const getLevelTitle = (lvl: number) => {
    if (lvl === 1) return "🌱 Sign Novice";
    if (lvl === 2) return "✋ Hand Learner";
    if (lvl === 3) return "👐 Gesture Apprentice";
    if (lvl === 4) return "🤟 Sign Adept";
    if (lvl === 5) return "🖐️ Hand Master";
    if (lvl === 6) return "👌 Sign Expert";
    if (lvl >= 7) return "👑 Sign Legend";
    return "🎯 Sign Student";
  };

  const nextLevelXp = 100 * profile.level;
  const xpToNextLevel = nextLevelXp - profile.totalXP;
  const xpProgress = (profile.totalXP / nextLevelXp) * 100;

  return (
    <div id="profile" className="w-full max-w-4xl mx-auto p-6 scroll-mt-24">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Header with Avatar */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-8 text-center text-white">
          <div className="text-7xl mb-3">{profile.avatar}</div>
          <div className="flex items-center justify-center gap-2">
            {isEditing ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Enter your name"
                  className="px-3 py-1 rounded-lg text-gray-800 text-center"
                  autoFocus
                />
                <button onClick={saveProfile} className="p-1 bg-green-500 rounded-lg hover:bg-green-600"><Save className="h-4 w-4 text-white" /></button>
                <button onClick={() => setIsEditing(false)} className="p-1 bg-gray-500 rounded-lg hover:bg-gray-600"><X className="h-4 w-4 text-white" /></button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold">{profile.name}</h2>
                <button onClick={() => { setEditName(profile.name); setIsEditing(true); }} className="p-1 hover:bg-white/20 rounded-lg transition">
                  <Edit2 className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
          <p className="text-purple-100 text-sm mt-1">Member since {new Date(profile.joinDate).toLocaleDateString()}</p>
        </div>

        {/* XP Progress Bar */}
        <div className="p-6 pb-0">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Level {profile.level} - {getLevelTitle(profile.level)}</span>
            <span className="text-gray-600">{profile.totalXP} / {nextLevelXp} XP</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500" style={{ width: `${Math.min(xpProgress, 100)}%` }} />
          </div>
          {xpToNextLevel > 0 && (
            <p className="text-xs text-gray-400 mt-1">{xpToNextLevel} XP to next level</p>
          )}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-gray-50 border-b border-gray-100">
          <div className="text-center">
            <Trophy className="h-5 w-5 text-yellow-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-gray-800">{profile.totalScore}</p>
            <p className="text-xs text-gray-500">Total Score</p>
          </div>
          <div className="text-center">
            <Star className="h-5 w-5 text-purple-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-gray-800">{profile.totalXP}</p>
            <p className="text-xs text-gray-500">Total XP</p>
          </div>
          <div className="text-center">
            <Award className="h-5 w-5 text-green-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-gray-800">{profile.level}</p>
            <p className="text-xs text-gray-500">Level</p>
          </div>
          <div className="text-center">
            <Flame className="h-5 w-5 text-orange-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-gray-800">{profile.bestStreak}</p>
            <p className="text-xs text-gray-500">Best Streak</p>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-2 gap-4 p-6 border-b border-gray-100">
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
            <Target className="h-6 w-6 text-blue-500" />
            <div>
              <p className="text-xs text-gray-500">Games Played</p>
              <p className="text-lg font-bold text-gray-800">{profile.gamesPlayed}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
            <Zap className="h-6 w-6 text-green-500" />
            <div>
              <p className="text-xs text-gray-500">Accuracy</p>
              <p className="text-lg font-bold text-gray-800">{profile.accuracy}%</p>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="p-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-500" />
            Achievements
            <span className="text-xs text-gray-400 ml-2">{achievements.filter(a => a.achieved).length}/{achievements.length} unlocked</span>
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.name}
                className={`flex items-center gap-3 p-3 rounded-xl transition ${
                  achievement.achieved 
                    ? `${achievement.color} border` 
                    : 'bg-gray-50 opacity-60 border border-gray-200'
                }`}
              >
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800 text-sm">{achievement.name}</p>
                  <p className="text-xs text-gray-500">{achievement.description}</p>
                </div>
                {achievement.achieved && <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />}
              </div>
            ))}
          </div>
        </div>

        {/* Favorite Gesture */}
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Favorite Gesture
          </h3>
          <div className="flex items-center gap-4">
            <div className="text-4xl">🤟</div>
            <div>
              <p className="font-medium text-gray-800">Keep practicing!</p>
              <p className="text-sm text-gray-500">Complete more lessons to unlock your favorite gesture</p>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="p-6 text-center border-t border-gray-100">
          <p className="text-sm text-gray-500">
            🎯 Keep playing to level up and unlock more achievements!
          </p>
          <button
            onClick={() => {
              const gameSection = document.getElementById('game');
              if (gameSection) gameSection.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-3 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition"
          >
            Play Game to Earn More XP
          </button>
        </div>
      </div>
    </div>
  );
}