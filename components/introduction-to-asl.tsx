'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, History, Hand, Brain, Globe, Heart, 
  Calendar, Users, Lightbulb, 
  Youtube, FileText, ExternalLink,
  Award, Star, Languages, Info, AlertCircle,
  School, GraduationCap
} from 'lucide-react';

// Statistics about ASL
const statistics = [
  { number: "500,000+", label: "ASL Users in USA", icon: Users },
  { number: "3rd", label: "Most studied language", icon: BookOpen },
  { number: "200+", label: "Years of history", icon: Calendar },
  { number: "60%", label: "Similar to French Sign", icon: Languages },
];

// Common Myths vs Facts
const mythsFacts = [
  { myth: "ASL is universal", fact: "Every country has its own sign language. ASL is primarily used in USA and Canada." },
  { myth: "ASL is just gestures", fact: "ASL has its own grammar, syntax, and sentence structure, just like spoken languages." },
  { myth: "Sign language is easy to learn", fact: "ASL takes time and practice, like learning any new language - but it's rewarding!" },
  { myth: "All Deaf people can read lips", fact: "Lip reading is difficult and only about 30% of sounds are visible on the lips." },
];

// Key ASL Features
const keyFeatures = [
  { icon: Hand, title: "Hand Shapes", description: "Specific hand configurations represent different concepts and letters" },
  { icon: Brain, title: "Grammar", description: "Topic-comment structure - you state the topic first, then comment about it" },
  { icon: Hand, title: "Location", description: "Where you sign matters - different locations change meaning" },
  { icon: Hand, title: "Movement", description: "How you move your hands affects the meaning of the sign" },
  { icon: Hand, title: "Palm Orientation", description: "Which direction your palm faces can change the sign" },
  { icon: Hand, title: "Non-Manual Signals", description: "Facial expressions and body language are essential grammar" },
];

// Learning Resources
const learningResources = [
  { title: "Lifeprint / Bill Vicars", description: "Free ASL lessons from a Deaf professor", type: "Website", icon: BookOpen, url: "https://www.lifeprint.com/", color: "from-blue-500 to-cyan-500" },
  { title: "ASL That!", description: "YouTube channel with clear ASL tutorials", type: "YouTube", icon: Youtube, url: "https://www.youtube.com/c/ASLThat", color: "from-red-500 to-orange-500" },
  { title: "Handspeak", description: "ASL dictionary and learning resources", type: "Website", icon: FileText, url: "https://www.handspeak.com/", color: "from-green-500 to-teal-500" },
  { title: "NAD", description: "National Association of the Deaf", type: "Organization", icon: Users, url: "https://www.nad.org/", color: "from-purple-500 to-pink-500" },
];

// Timeline of ASL History
const timelineEvents = [
  { year: "1817", event: "First American school for the Deaf opens in Hartford, CT" },
  { year: "1864", event: "Gallaudet University (first Deaf university) established" },
  { year: "1960", event: "ASL recognized as a distinct language by linguist William Stokoe" },
  { year: "1988", event: "Deaf President Now movement at Gallaudet University" },
];

// Fun Facts
const funFacts = [
  "ASL is the 4th most used language in the United States",
  "Sign languages have been used for thousands of years",
  "Different dialects exist in ASL (similar to Southern vs Boston accents)",
  "ASL can be used underwater or through windows!",
  "The ASL sign for 'past' is made by throwing a hand over your shoulder",
  "Some signs look like what they represent (iconic signs)",
];

export function IntroductionToASL() {
  const sections = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'history', label: 'History', icon: History },
    { id: 'features', label: 'Key Features', icon: Hand },
    { id: 'myths', label: 'Myths vs Facts', icon: Lightbulb },
    { id: 'resources', label: 'Resources', icon: FileText },
    { id: 'fun-facts', label: 'Fun Facts', icon: Star },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(`intro-${sectionId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 rounded-2xl p-8 mb-8 text-center">
        <div className="text-6xl mb-4">🤟📖</div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          Introduction to ASL
        </h1>
        <p className="text-base text-gray-700 max-w-2xl mx-auto">
          American Sign Language is a complete, natural language that serves as the primary 
          sign language of Deaf communities in the United States and most of Canada.
        </p>
        
        {/* Statistics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {statistics.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white/60 backdrop-blur rounded-xl p-2">
                <Icon className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-gray-800">{stat.number}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section Navigation */}
      <div className="sticky top-20 z-30 mb-8">
        <div className="backdrop-blur-xl bg-white/70 rounded-xl shadow-lg border border-white/20 p-1.5">
          <div className="flex flex-wrap justify-center gap-1">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium transition flex items-center gap-1.5 hover:bg-white/50"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div id="intro-overview" className="scroll-mt-24 mb-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-1.5">
              <BookOpen className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">What is ASL?</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                American Sign Language (ASL) is a <strong>complete, natural language</strong> that uses 
                hand shapes, facial expressions, and body movements to convey meaning. It is the 
                <strong> primary language of Deaf communities</strong> in the United States and most of Canada.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                ASL is <strong>not a universal language</strong> - just as spoken languages vary by country, 
                each country has its own sign language.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 text-sm mb-2">ASL vs English Example:</h3>
              <div className="space-y-2">
                <div className="bg-white rounded-lg p-2">
                  <p className="text-xs text-gray-500">English:</p>
                  <p className="text-sm font-medium">"I am going to the store."</p>
                </div>
                <div className="text-center text-gray-400 text-xs">⬇️</div>
                <div className="bg-white rounded-lg p-2 border-l-3 border-purple-500">
                  <p className="text-xs text-gray-500">ASL Gloss:</p>
                  <p className="text-sm font-medium text-purple-700">"STORE I GO"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History Section */}
      <div id="intro-history" className="scroll-mt-24 mb-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-1.5">
              <History className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">History of ASL</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-5">
            <div className="md:col-span-2">
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                ASL traces its roots to the early 19th century. In 1817, Thomas Hopkins Gallaudet 
                and Laurent Clerc established the first American school for the Deaf in Hartford, 
                Connecticut. Clerc was a Deaf teacher from France who brought French Sign Language (LSF) 
                to America. This merged with existing local sign systems to create what would become ASL.
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-3">
              <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-orange-500" />
                Key Milestones
              </h3>
              <div className="space-y-2">
                {timelineEvents.map((event, idx) => (
                  <div key={idx} className="flex gap-2 text-xs">
                    <div className="font-bold text-orange-500 min-w-[45px]">{event.year}</div>
                    <p className="text-gray-600">{event.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features Section */}
      <div id="intro-features" className="scroll-mt-24 mb-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-lg p-1.5">
              <Hand className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Key Features of ASL</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {keyFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-gray-50 rounded-lg p-3">
                  <Icon className="h-5 w-5 text-purple-500 mb-1" />
                  <h3 className="font-semibold text-gray-800 text-sm">{feature.title}</h3>
                  <p className="text-xs text-gray-500">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Myths vs Facts Section */}
      <div id="intro-myths" className="scroll-mt-24 mb-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-lg p-1.5">
              <Lightbulb className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Common Myths vs Facts</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-3">
            {mythsFacts.map((item, idx) => (
              <div key={idx} className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <span className="text-lg">❌</span>
                  <p className="text-sm font-semibold text-red-700">{item.myth}</p>
                </div>
                <div className="flex items-start gap-2 mt-2">
                  <span className="text-lg">✅</span>
                  <p className="text-sm font-semibold text-green-700">{item.fact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Learning Resources Section */}
      <div id="intro-resources" className="scroll-mt-24 mb-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-1.5">
              <FileText className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Learning Resources</h2>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-3">
            {learningResources.map((resource) => {
              const Icon = resource.icon;
              return (
                <a
                  key={resource.title}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-gradient-to-r ${resource.color} rounded-lg p-3 text-white hover:shadow-md transition group flex items-center justify-between`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    <div>
                      <p className="font-semibold text-sm">{resource.title}</p>
                      <p className="text-xs text-white/80">{resource.description}</p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fun Facts Section */}
      <div id="intro-fun-facts" className="scroll-mt-24 mb-8">
        <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-lg p-1.5">
              <Star className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Fun Facts About ASL</h2>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-2">
            {funFacts.map((fact, idx) => (
              <div key={idx} className="bg-white/80 rounded-lg p-2 flex items-center gap-2">
                <span className="text-lg">✨</span>
                <p className="text-xs text-gray-700">{fact}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <Heart className="h-6 w-6 text-red-400 mx-auto mb-1" />
            <p className="text-xs text-gray-600">
              "Learning sign language opens doors to a vibrant community and rich culture."
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-5 text-center text-white">
        <h3 className="text-lg font-bold mb-1">Ready to Start Learning?</h3>
        <p className="text-white/80 text-sm mb-3">
          Practice with our interactive game, explore the dictionary, or browse common phrases.
        </p>
        <div className="flex gap-2 justify-center flex-wrap">
          <button
            onClick={() => document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-4 py-1.5 bg-white text-purple-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition"
          >
            🎮 Play Game
          </button>
          <button
            onClick={() => document.getElementById('dictionary')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-4 py-1.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition"
          >
            📚 Dictionary
          </button>
          <button
            onClick={() => document.getElementById('phrases')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-4 py-1.5 bg-pink-600 text-white rounded-lg text-sm font-medium hover:bg-pink-700 transition"
          >
            💬 Phrases
          </button>
        </div>
      </div>
    </div>
  );
}