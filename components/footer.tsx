'use client';

import { Heart, Coffee, Github, Twitter } from 'lucide-react';

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-12">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className="text-2xl">🤟</span>
            <span className="font-semibold text-gray-800">Sign Bridge</span>
          </div>
          
          <div className="flex gap-6 flex-wrap justify-center">
            <button onClick={() => scrollToSection('game')} className="text-sm text-gray-500 hover:text-purple-600 transition">Game</button>
            <button onClick={() => scrollToSection('dictionary')} className="text-sm text-gray-500 hover:text-purple-600 transition">Dictionary</button>
            <button onClick={() => scrollToSection('phrases')} className="text-sm text-gray-500 hover:text-purple-600 transition">Phrases</button>
            <button onClick={() => scrollToSection('guide')} className="text-sm text-gray-500 hover:text-purple-600 transition">Guide</button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-sm text-gray-500 hover:text-purple-600 transition">How It Works</button>
            <button onClick={() => scrollToSection('features')} className="text-sm text-gray-500 hover:text-purple-600 transition">Features</button>
          </div>
          
          <div className="flex gap-3">
            <a href="#" className="text-gray-400 hover:text-purple-500 transition">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-500 transition">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            Made with <Heart className="h-4 w-4 text-red-400 inline" /> to break communication barriers
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Open source. Open hearts. Open communication. 🤟
          </p>
          <p className="text-xs text-gray-300 mt-4">
            ASL recognition powered by MediaPipe | Built for accessibility
          </p>
        </div>
      </div>
    </footer>
  );
}