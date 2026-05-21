// context/GameContext.tsx
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface GameContextType {
  score: number;
  setScore: (score: number) => void;
  xp: number;
  setXp: (xp: number) => void;
  level: number;
  setLevel: (level: number) => void;
  streak: number;
  setStreak: (streak: number) => void;
  addPoints: (points: number, xpGained: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const levelXpRequirements = [0, 100, 250, 450, 700, 1000, 1500, 2000];

export function GameProvider({ children }: { children: ReactNode }) {
  const [score, setScore] = useState(2840); // Dummy data
  const [xp, setXp] = useState(1250);
  const [level, setLevel] = useState(12);
  const [streak, setStreak] = useState(7);

  // Load saved data
  useEffect(() => {
    const savedScore = localStorage.getItem('gameScore');
    const savedXp = localStorage.getItem('gameXp');
    const savedLevel = localStorage.getItem('gameLevel');
    const savedStreak = localStorage.getItem('gameStreak');
    
    if (savedScore) setScore(parseInt(savedScore));
    if (savedXp) setXp(parseInt(savedXp));
    if (savedLevel) setLevel(parseInt(savedLevel));
    if (savedStreak) setStreak(parseInt(savedStreak));
  }, []);

  // Save data when changed
  useEffect(() => {
    localStorage.setItem('gameScore', score.toString());
    localStorage.setItem('gameXp', xp.toString());
    localStorage.setItem('gameLevel', level.toString());
    localStorage.setItem('gameStreak', streak.toString());
  }, [score, xp, level, streak]);

  // Update level based on XP
  useEffect(() => {
    let newLevel = 1;
    for (let i = levelXpRequirements.length - 1; i >= 0; i--) {
      if (xp >= levelXpRequirements[i]) {
        newLevel = i + 1;
        break;
      }
    }
    if (newLevel !== level) setLevel(newLevel);
  }, [xp, level]);

  const addPoints = (points: number, xpGained: number) => {
    setScore(prev => prev + points);
    setXp(prev => prev + xpGained);
    setStreak(prev => prev + 1);
  };

  return (
    <GameContext.Provider value={{
      score, setScore,
      xp, setXp,
      level, setLevel,
      streak, setStreak,
      addPoints
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
}