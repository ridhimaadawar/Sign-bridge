'use client';

import { useState } from 'react';
import { Menu, X, BookOpen, MessageCircle, Home, Gamepad2, Trophy, Zap, Star, Calendar, User } from 'lucide-react';
import { useGame } from '@/context/GameContext';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { score, xp, level } = useGame();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const getLevelTitle = (lvl: number) => {
    if (lvl === 1) return "Novice";
    if (lvl === 2) return "Learner";
    if (lvl === 3) return "Apprentice";
    if (lvl === 4) return "Adept";
    if (lvl === 5) return "Master";
    if (lvl >= 6) return "Legend";
    return "Student";
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className="text-2xl">🤟</span>
            <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Sign Bridge
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-5">
            <button onClick={() => scrollToSection('introduction')} className="text-gray-600 hover:text-purple-600 transition text-sm font-medium">
              Intro
            </button>
            <button onClick={() => scrollToSection('game')} className="text-gray-600 hover:text-purple-600 transition text-sm font-medium">
              Game
            </button>
            <button onClick={() => scrollToSection('dictionary')} className="text-gray-600 hover:text-purple-600 transition text-sm font-medium">
              Dictionary
            </button>
            <button onClick={() => scrollToSection('phrases')} className="text-gray-600 hover:text-purple-600 transition text-sm font-medium">
              Phrases
            </button>
            <button onClick={() => scrollToSection('leaderboard')} className="text-gray-600 hover:text-purple-600 transition text-sm font-medium">
              Leaderboard
            </button>
            <button onClick={() => scrollToSection('challenges')} className="text-gray-600 hover:text-purple-600 transition text-sm font-medium">
              Challenges
            </button>
            <button onClick={() => scrollToSection('profile')} className="text-gray-600 hover:text-purple-600 transition text-sm font-medium">
              Profile
            </button>
          </div>

          {/* Right Section - Score Display Only */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full px-3 py-1.5 shadow-sm border border-purple-100">
              <div className="flex items-center gap-1">
                <Trophy className="h-3.5 w-3.5 text-yellow-500" />
                <span className="font-bold text-gray-800 text-sm">{score}</span>
              </div>
              <div className="w-px h-3 bg-purple-200" />
              <div className="flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 text-purple-500" />
                <span className="font-bold text-gray-800 text-sm">{xp}</span>
              </div>
              <div className="w-px h-3 bg-purple-200" />
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-orange-500" />
                <span className="font-bold text-gray-800 text-sm">Lv.{level}</span>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-600">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              {/* Mobile Score Display */}
              <div className="flex items-center justify-between bg-gradient-to-r from-purple-50 to-pink-50 rounded-full px-4 py-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Trophy className="h-4 w-4 text-yellow-500" />
                    <span className="font-bold text-sm">{score}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="h-4 w-4 text-purple-500" />
                    <span className="font-bold text-sm">{xp}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-orange-500" />
                    <span className="font-bold text-sm">Lv.{level}</span>
                  </div>
                </div>
              </div>
              
              <button onClick={() => scrollToSection('introduction')} className="text-gray-600 hover:text-purple-600 transition py-2 text-left">
                📖 Introduction
              </button>
              <button onClick={() => scrollToSection('game')} className="text-gray-600 hover:text-purple-600 transition py-2 text-left">
                🎮 Game
              </button>
              <button onClick={() => scrollToSection('dictionary')} className="text-gray-600 hover:text-purple-600 transition py-2 text-left">
                📚 Dictionary
              </button>
              <button onClick={() => scrollToSection('phrases')} className="text-gray-600 hover:text-purple-600 transition py-2 text-left">
                💬 Phrases
              </button>
              <button onClick={() => scrollToSection('leaderboard')} className="text-gray-600 hover:text-purple-600 transition py-2 text-left">
                🏆 Leaderboard
              </button>
              <button onClick={() => scrollToSection('challenges')} className="text-gray-600 hover:text-purple-600 transition py-2 text-left">
                📅 Challenges
              </button>
              <button onClick={() => scrollToSection('profile')} className="text-gray-600 hover:text-purple-600 transition py-2 text-left">
                👤 Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}