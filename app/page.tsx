'use client';

import { useState, useEffect } from 'react';
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import InterviewSectionFixed from "@/components/interview-section";
import { ASLDictionary } from "@/components/asl-dictionary";
import { PhraseLibrary } from "@/components/phrase-library";
import { IntroductionToASL } from "@/components/introduction-to-asl";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";
import { Leaderboard } from "@/components/leaderboard";
import { DailyChallenges } from "@/components/daily-challenges";
import { UserProfile } from "@/components/user-profile";

export default function Home() {
  const [activeSection, setActiveSection] = useState<'introduction' | 'game' | 'dictionary' | 'phrases' | 'leaderboard' | 'challenges' | 'profile'>('introduction');

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash === 'game') setActiveSection('game');
    else if (hash === 'dictionary') setActiveSection('dictionary');
    else if (hash === 'phrases') setActiveSection('phrases');
    else if (hash === 'leaderboard') setActiveSection('leaderboard');
    else if (hash === 'challenges') setActiveSection('challenges');
    else if (hash === 'profile') setActiveSection('profile');
    else setActiveSection('introduction');
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        
        {/* Main Navigation Tabs - Floating Glassmorphism */}
        <div className="sticky top-16 z-40 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="backdrop-blur-xl bg-white/70 rounded-2xl shadow-lg border border-white/20 p-1.5">
              <div className="flex flex-wrap justify-center gap-1">
                <button
                  onClick={() => setActiveSection('introduction')}
                  className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === 'introduction' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                  }`}
                >
                  <span>📖</span>
                  <span className="hidden sm:inline">Introduction</span>
                </button>
                <button
                  onClick={() => setActiveSection('game')}
                  className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === 'game' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                  }`}
                >
                  <span>🎮</span>
                  <span className="hidden sm:inline">Game</span>
                </button>
                <button
                  onClick={() => setActiveSection('dictionary')}
                  className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === 'dictionary' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                  }`}
                >
                  <span>📚</span>
                  <span className="hidden sm:inline">Dictionary</span>
                </button>
                <button
                  onClick={() => setActiveSection('phrases')}
                  className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === 'phrases' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                  }`}
                >
                  <span>💬</span>
                  <span className="hidden sm:inline">Phrases</span>
                </button>
                <button
                  onClick={() => setActiveSection('leaderboard')}
                  className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === 'leaderboard' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                  }`}
                >
                  <span>🏆</span>
                  <span className="hidden sm:inline">Leaderboard</span>
                </button>
                <button
                  onClick={() => setActiveSection('challenges')}
                  className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === 'challenges' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                  }`}
                >
                  <span>📅</span>
                  <span className="hidden sm:inline">Challenges</span>
                </button>
                <button
                  onClick={() => setActiveSection('profile')}
                  className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === 'profile' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md transform scale-105' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                  }`}
                >
                  <span>👤</span>
                  <span className="hidden sm:inline">Profile</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sections */}
        <div id="introduction" className="scroll-mt-24">
          {activeSection === 'introduction' && <IntroductionToASL />}
        </div>
        <div id="game" className="scroll-mt-24">
          {activeSection === 'game' && <InterviewSectionFixed />}
        </div>
        <div id="dictionary" className="scroll-mt-24">
          {activeSection === 'dictionary' && <ASLDictionary />}
        </div>
        <div id="phrases" className="scroll-mt-24">
          {activeSection === 'phrases' && <PhraseLibrary />}
        </div>
        <div id="leaderboard" className="scroll-mt-24">
          {activeSection === 'leaderboard' && <Leaderboard />}
        </div>
        <div id="challenges" className="scroll-mt-24">
          {activeSection === 'challenges' && <DailyChallenges />}
        </div>
        <div id="profile" className="scroll-mt-24">
          {activeSection === 'profile' && <UserProfile />}
        </div>
        
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}