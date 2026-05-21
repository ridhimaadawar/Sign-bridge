'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, AlignJustify, Hash, Languages, Globe, Heart, ArrowRight } from 'lucide-react';

const alphabetData = [
  { letter: 'A', image: '👆', description: 'Fist with thumb on side' },
  { letter: 'B', image: '🖐️', description: 'Open hand, fingers together, thumb across palm' },
  { letter: 'C', image: '🥨', description: 'C shape with thumb and fingers' },
  { letter: 'D', image: '☝️', description: 'Index finger up, rest curled' },
  { letter: 'E', image: '🤛', description: 'All fingers curled, thumb tucked' },
  { letter: 'F', image: '👌', description: 'Circle with index and thumb, other fingers up' },
  { letter: 'G', image: '👉', description: 'Index finger pointing sideways' },
  { letter: 'H', image: '✌️', description: 'Index and middle fingers sideways' },
  { letter: 'I', image: '🤙', description: 'Pinky up, thumb across' },
  { letter: 'J', image: '🤙', description: 'Pinky draws a J in the air' },
  { letter: 'K', image: '✌️', description: 'Index and middle up, thumb between' },
  { letter: 'L', image: '👍', description: 'L shape with thumb and index' },
  { letter: 'M', image: '🤟', description: 'Three fingers over thumb' },
  { letter: 'N', image: '🤞', description: 'Two fingers over thumb' },
  { letter: 'O', image: '👌', description: 'O shape with all fingers' },
  { letter: 'P', image: '👆', description: 'Index and middle pointing down' },
  { letter: 'Q', image: '👇', description: 'Index and thumb pointing down' },
  { letter: 'R', image: '🤞', description: 'Crossed index and middle fingers' },
  { letter: 'S', image: '✊', description: 'Fist with thumb over fingers' },
  { letter: 'T', image: '🤙', description: 'Fist with thumb between fingers' },
  { letter: 'U', image: '☝️', description: 'Index and middle up together' },
  { letter: 'V', image: '✌️', description: 'Index and middle up apart (peace sign)' },
  { letter: 'W', image: '🤟', description: 'Index, middle, ring up' },
  { letter: 'X', image: '🤞', description: 'Bent index finger' },
  { letter: 'Y', image: '🤙', description: 'Thumb and pinky out' },
  { letter: 'Z', image: '👉', description: 'Index finger draws Z in air' },
];

const numbersData = [
  { number: '1', sign: '☝️', description: 'Index finger up' },
  { number: '2', sign: '✌️', description: 'Index and middle up' },
  { number: '3', sign: '🤟', description: 'Index, middle, ring up' },
  { number: '4', sign: '🖖', description: 'Index to pinky up, thumb tucked' },
  { number: '5', sign: '🖐️', description: 'Open hand, all fingers spread' },
  { number: '6', sign: '🤙', description: 'Thumb and pinky out' },
  { number: '7', sign: '👍', description: 'Thumb and index out' },
  { number: '8', sign: '☝️', description: 'Index and thumb out' },
  { number: '9', sign: '🤞', description: 'Index curled, others up' },
  { number: '10', sign: '👊', description: 'Thumb shakes side to side' },
];

const resources = [
  { title: "Lifeprint (Bill Vicars)", url: "https://www.lifeprint.com/", description: "Free ASL lessons and dictionary", icon: "🎓" },
  { title: "ASL That!", url: "https://www.youtube.com/c/ASLThat", description: "YouTube channel with clear tutorials", icon: "📺" },
  { title: "Handspeak", url: "https://www.handspeak.com/", description: "ASL dictionary and resources", icon: "📚" },
  { title: "National Association of the Deaf", url: "https://www.nad.org/", description: "Advocacy and resources", icon: "🏛️" },
];

const signLanguages = [
  { name: "ASL (American Sign Language)", countries: ["USA", "Canada (most parts)"], features: "One-handed alphabet" },
  { name: "BSL (British Sign Language)", countries: ["United Kingdom"], features: "Two-handed alphabet" },
  { name: "Auslan (Australian Sign Language)", countries: ["Australia"], features: "Two-handed alphabet" },
  { name: "ISL (International Sign)", countries: ["International events"], features: "Simplified, universal" },
  { name: "LSF (French Sign Language)", countries: ["France"], features: "One-handed, ASL ancestor" },
  { name: "DGS (German Sign Language)", countries: ["Germany"], features: "One-handed" },
];

export function ASLGuide() {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: '📖 About ASL', icon: BookOpen },
    { id: 'alphabet', label: '🔤 Alphabet', icon: AlignJustify },
    { id: 'numbers', label: '🔢 Numbers', icon: Hash },
    { id: 'languages', label: '🌍 Sign Languages', icon: Languages },
    { id: 'resources', label: '📚 Resources', icon: Globe },
  ];

  return (
    <div id="guide" className="w-full max-w-6xl mx-auto p-6 scroll-mt-24">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🤟</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">American Sign Language Guide</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your comprehensive resource for learning ASL - from alphabet to conversation
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200 pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">What is ASL?</h3>
                <p className="text-gray-700 leading-relaxed">
                  American Sign Language (ASL) is a complete, natural language that serves as the 
                  primary sign language of Deaf communities in the United States and most of Canada. 
                  It is not a universal language - each country has its own sign language.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="font-bold text-gray-800 mb-2">📜 History of ASL</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    ASL developed in the early 19th century at the American School for the Deaf 
                    in Hartford, Connecticut. It combines French Sign Language with local signs 
                    and home signs used in America.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="font-bold text-gray-800 mb-2">🗣️ ASL vs English</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    ASL has its own grammar, syntax, and sentence structure. It is not a signed 
                    version of English. For example, in ASL you might sign "STORE I GO" while 
                    English says "I am going to the store."
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="font-bold text-gray-800 mb-2">😊 Facial Expressions</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    In ASL, facial expressions are grammar! They show questions, emotions, 
                    and adverbs. Raising eyebrows indicates a yes/no question, while furrowing 
                    eyebrows indicates a wh- question (who, what, where, when, why).
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="font-bold text-gray-800 mb-2">🤟 Deaf Culture Tips</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    To get a Deaf person's attention, wave or tap their shoulder. Maintain 
                    eye contact while signing. Don't shout at someone signing - they can't hear 
                    you! The Deaf community values visual communication.
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-200">
                <h4 className="font-bold text-yellow-800 mb-2">💡 Quick Facts</h4>
                <ul className="grid md:grid-cols-2 gap-2 text-sm text-yellow-700">
                  <li>• ASL is the 3rd most studied language in US colleges</li>
                  <li>• About 500,000-2 million people use ASL in the US</li>
                  <li>• ASL has regional "accents" and dialects</li>
                  <li>• Sign languages have been around for centuries</li>
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'alphabet' && (
            <motion.div
              key="alphabet"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">ASL Alphabet (A-Z)</h3>
              <p className="text-gray-600 text-center mb-6">Finger spelling is used for names, places, and words without signs</p>
              <div className="grid grid-cols-4 sm:grid-cols-7 md:grid-cols-9 gap-3">
                {alphabetData.map((item) => (
                  <div key={item.letter} className="bg-gray-50 rounded-xl p-3 text-center hover:shadow-md transition">
                    <div className="text-4xl mb-2">{item.image}</div>
                    <div className="font-bold text-xl text-purple-600">{item.letter}</div>
                    <p className="text-xs text-gray-500 mt-1 hidden md:block">{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-700 text-center">
                  💡 Tip: Practice finger spelling common words like your name! Start slow, then build speed.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'numbers' && (
            <motion.div
              key="numbers"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">ASL Numbers (1-10)</h3>
              <p className="text-gray-600 text-center mb-6">Numbers are essential for everyday conversations</p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 max-w-2xl mx-auto">
                {numbersData.map((item) => (
                  <div key={item.number} className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-md transition">
                    <div className="text-5xl mb-2">{item.sign}</div>
                    <div className="font-bold text-2xl text-purple-600">{item.number}</div>
                    <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'languages' && (
            <motion.div
              key="languages"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Sign Languages Around the World</h3>
              <p className="text-gray-600 text-center mb-6">No universal sign language - each country has its own!</p>
              <div className="grid md:grid-cols-2 gap-4">
                {signLanguages.map((lang) => (
                  <div key={lang.name} className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-bold text-gray-800">{lang.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">📍 {lang.countries.join(', ')}</p>
                    <p className="text-sm text-purple-600 mt-1">✨ {lang.features}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700 text-center">
                  🌍 Fun fact: British Sign Language (BSL) and American Sign Language (ASL) are mutually 
                  unintelligible because they developed independently!
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'resources' && (
            <motion.div
              key="resources"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Learning Resources</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {resources.map((resource) => (
                  <a
                    key={resource.title}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-50 rounded-xl p-4 hover:shadow-md transition flex items-center gap-3 group"
                  >
                    <div className="text-3xl">{resource.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 group-hover:text-purple-600 transition">
                        {resource.title}
                      </h4>
                      <p className="text-sm text-gray-600">{resource.description}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-purple-500" />
                  </a>
                ))}
              </div>
              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-6 text-center">
                <Heart className="h-8 w-8 text-red-400 mx-auto mb-2" />
                <p className="text-gray-700">
                  "Learning sign language opens doors to a new community and culture. 
                  Every sign you learn brings us closer together."
                </p>
                <p className="text-sm text-purple-600 mt-2">— Start your journey today!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}