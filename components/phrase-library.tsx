'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Volume2, Copy, Check, Star, MessageCircle, AlertTriangle, 
  Play, RotateCcw, Youtube, X, Filter, ChevronDown
} from 'lucide-react';

interface Phrase {
  id: string;
  text: string;
  translation: string;
  category: string;
  usage: string;
  isEmergency?: boolean;
  handShape?: string;
  steps?: string[];
  youtubeUrl?: string;
}

const phraseLibrary: Phrase[] = [
  // Greetings
  { id: 'g1', text: "Hello! How are you?", translation: "A friendly greeting asking about someone's wellbeing", category: "Greetings", usage: "Casual conversations, meeting someone", isEmergency: false, handShape: "open", steps: ["Open your hand with fingers spread apart", "Palm facing outward", "Wave slightly from side to side", "Smile to show friendliness"] },
  { id: 'g2', text: "Nice to meet you!", translation: "Expression when meeting someone for the first time", category: "Greetings", usage: "First-time introductions", isEmergency: false, handShape: "handshake", steps: ["Extend your right hand", "Shake hands gently", "Nod your head", "Smile warmly"] },
  { id: 'g3', text: "Good morning!", translation: "Morning greeting", category: "Greetings", usage: "Morning conversations", isEmergency: false, handShape: "good", steps: ["Place flat hand on chin", "Move hand downward", "End with hand on chest", "Show a gentle smile"] },
  
  // Medical
  { id: 'm1', text: "I need a doctor immediately!", translation: "Urgent medical assistance request", category: "Medical", usage: "Medical emergencies", isEmergency: true, handShape: "help", steps: ["Make a fist with one hand", "Place it on open palm", "Lift both hands together", "Show urgent expression"] },
  { id: 'm2', text: "Where is the nearest hospital?", translation: "Asking for hospital location", category: "Medical", usage: "Medical emergencies", isEmergency: true, handShape: "where", steps: ["Point index finger up", "Move in a circle", "Look around questioningly", "Show concerned expression"] },
  { id: 'm3', text: "I am in pain.", translation: "Expressing physical discomfort", category: "Medical", usage: "Doctor visits", isEmergency: false, handShape: "pain", steps: ["Point both index fingers toward each other", "Twist them back and forth", "Wince slightly", "Point to where it hurts"] },
  
  // Emergency
  { id: 'e1', text: "Help! Emergency!", translation: "Urgent call for assistance", category: "Emergency", usage: "Any dangerous situation", isEmergency: true, handShape: "help", steps: ["Raise one hand up", "Wave frantically", "Show panicked expression", "Repeat the motion"] },
  { id: 'e2', text: "Call the police!", translation: "Request for law enforcement", category: "Emergency", usage: "Crime or danger", isEmergency: true, handShape: "call", steps: ["Make a 'C' shape with your hand", "Place near your ear like a phone", "Mouth '911' clearly", "Show urgency"] },
  { id: 'e3', text: "There's a fire!", translation: "Alerting about fire", category: "Emergency", usage: "Fire emergencies", isEmergency: true, handShape: "fire", steps: ["Make wiggling fingers", "Move hands upward like flames", "Point toward the fire", "Show alarm"] },
  
  // IT/Software
  { id: 'i1', text: "My computer isn't working.", translation: "Reporting technical issue", category: "IT", usage: "IT support", isEmergency: false, handShape: "computer", steps: ["Make typing motion with hands", "Shrug shoulders", "Shake head 'no'", "Show frustrated expression"] },
  { id: 'i2', text: "Can you help me debug this code?", translation: "Requesting programming help", category: "IT", usage: "Software development", isEmergency: false, handShape: "help", steps: ["Point at screen", "Make 'help' sign", "Look questioningly", "Point at code"] },
  
  // HR/Behavioral
  { id: 'h1', text: "I work well in teams.", translation: "Stating teamwork ability", category: "HR", usage: "Job interviews", isEmergency: false, handShape: "team", steps: ["Make 'T' shapes with both hands", "Circle them together", "Nod confidently", "Smile"] },
  { id: 'h2', text: "I can handle pressure.", translation: "Stating stress management", category: "HR", usage: "Job interviews", isEmergency: false, handShape: "strong", steps: ["Make fists", "Cross arms over chest", "Show determined face", "Nod firmly"] },
  
  // Customer Support
  { id: 'c1', text: "I need help with my order.", translation: "Customer support request", category: "Customer Support", usage: "Online shopping", isEmergency: false, handShape: "help", steps: ["Raise hand", "Make 'help' sign", "Point at order", "Show polite expression"] },
  { id: 'c2', text: "Thank you for your help!", translation: "Express gratitude", category: "Customer Support", usage: "After receiving help", isEmergency: false, handShape: "thank", steps: ["Place flat hand on chin", "Move forward and down", "Smile warmly", "Nod appreciatively"] },
  
  // General Communication
  { id: 'gc1', text: "What is your name?", translation: "Asking someone's name", category: "General", usage: "Introductions", isEmergency: false, handShape: "what", steps: ["Shrug shoulders", "Hold palms up", "Look curious", "Point at person"] },
  { id: 'gc2', text: "I don't understand.", translation: "Requesting clarification", category: "General", usage: "Confusion", isEmergency: false, handShape: "dont-understand", steps: ["Touch forehead", "Move hand away", "Shake head 'no'", "Look confused"] },
  { id: 'gc3', text: "Can you repeat that?", translation: "Requesting repetition", category: "General", usage: "Misunderstanding", isEmergency: false, handShape: "repeat", steps: ["Make a circular motion with finger", "Point at speaker", "Look attentive", "Cup ear slightly"] },
];

const categories = ['All', 'Greetings', 'Medical', 'Emergency', 'IT', 'HR', 'Customer Support', 'General'];

// Hand animation component
function HandAnimation({ handShape, steps, isPlaying, onPlay, onReset }: { handShape: string; steps?: string[]; isPlaying: boolean; onPlay: () => void; onReset: () => void }) {
  
  const getHandSVG = () => {
    switch(handShape) {
      case 'open':
        return (
          <svg viewBox="0 0 200 200" className="w-40 h-40 mx-auto">
            <motion.g
              animate={isPlaying ? { rotate: [-5, 5, -5] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <circle cx="100" cy="100" r="40" fill="#fcd34d" stroke="#d97706" strokeWidth="2" />
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.rect
                  key={i}
                  x={85 + Math.sin(i * 1.2) * 20}
                  y={50}
                  width="8"
                  height="50"
                  rx="4"
                  fill="#fcd34d"
                  stroke="#d97706"
                  strokeWidth="1.5"
                  animate={isPlaying ? { y: [50, 45, 50] } : {}}
                  transition={{ duration: 0.8, delay: i * 0.1, repeat: Infinity }}
                  transform={`rotate(${(i - 2) * 15}, ${90 + Math.sin(i * 1.2) * 20}, 75)`}
                />
              ))}
            </motion.g>
            <text x="100" y="180" textAnchor="middle" fill="#d97706" fontSize="12" fontWeight="500">👋 Wave your hand</text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 200 200" className="w-40 h-40 mx-auto">
            <circle cx="100" cy="100" r="40" fill="#fcd34d" stroke="#d97706" strokeWidth="2" />
            <text x="100" y="165" textAnchor="middle" fill="#d97706" fontSize="14" fontWeight="500">🖐️ Make the sign</text>
          </svg>
        );
    }
  };

  return (
    <div className="bg-amber-50 rounded-xl p-6 text-center">
      <div className="relative">
        {getHandSVG()}
        <div className="flex justify-center gap-3 mt-4">
          <button onClick={onPlay} className="px-3 py-1.5 bg-green-500 text-white rounded-lg text-sm flex items-center gap-1">
            <Play className="h-3 w-3" /> Animate
          </button>
          <button onClick={onReset} className="px-3 py-1.5 bg-gray-500 text-white rounded-lg text-sm flex items-center gap-1">
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>
      {steps && steps.length > 0 && (
        <div className="mt-4 text-left">
          <h4 className="font-semibold text-amber-700 mb-2 text-sm">📖 How to sign:</h4>
          <ul className="space-y-1">
            {steps.map((step, idx) => (
              <li key={idx} className="text-xs text-gray-600 flex items-start gap-1">
                <span className="text-amber-500">{idx + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// YouTube Video Component
function YouTubeTutorial({ youtubeUrl, title }: { youtubeUrl?: string; title: string }) {
  if (!youtubeUrl) {
    return (
      <div className="bg-gray-100 rounded-xl p-6 text-center">
        <Youtube className="h-10 w-10 text-red-400 mx-auto mb-2" />
        <p className="text-gray-500 text-sm">Video tutorial coming soon</p>
      </div>
    );
  }
  return (
    <div className="rounded-xl overflow-hidden bg-black">
      <iframe
        width="100%"
        height="200"
        src={youtubeUrl}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full"
      />
    </div>
  );
}

export function PhraseLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPhrase, setSelectedPhrase] = useState<Phrase | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredPhrases = phraseLibrary.filter(phrase => {
    const matchesSearch = phrase.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          phrase.translation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || phrase.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const speakPhrase = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const startAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 3000);
  };

  return (
    <div id="phrases" className="w-full max-w-6xl mx-auto p-6 scroll-mt-24">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">💬 Phrase Library</h2>
          <p className="text-purple-100">Common phrases organized by category for quick communication</p>
          <p className="text-purple-200 text-sm mt-1">✨ Click any phrase to see hand animation or video tutorial</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search phrases..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            
            {/* Category Filter Dropdown for Mobile */}
            <div className="md:hidden">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between text-gray-700"
              >
                <span>Category: {selectedCategory}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
              {showFilters && (
                <div className="mt-2 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setShowFilters(false); }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 ${selectedCategory === cat ? 'bg-purple-50 text-purple-600 font-medium' : 'text-gray-600'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Category Filter for Desktop */}
            <div className="hidden md:flex gap-2 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          {/* Search Results Count */}
          {searchTerm && (
            <p className="text-sm text-gray-500 mt-3">
              Found {filteredPhrases.length} phrase{filteredPhrases.length !== 1 ? 's' : ''} matching "{searchTerm}"
            </p>
          )}
        </div>

        {/* Main Content - Two Columns */}
        <div className="grid lg:grid-cols-2 gap-0">
          
          {/* Left Column - Phrase List */}
          <div className="border-r border-gray-100 max-h-[600px] overflow-y-auto">
            <div className="p-4 space-y-2">
              {filteredPhrases.length === 0 ? (
                <div className="text-center py-12">
                  <MessageCircle className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No phrases found</p>
                  <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="text-purple-500 text-sm mt-2">
                    Clear filters
                  </button>
                </div>
              ) : (
                filteredPhrases.map(phrase => (
                  <motion.div
                    key={phrase.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => { setSelectedPhrase(phrase); setShowVideo(false); }}
                    className={`p-4 rounded-xl cursor-pointer transition-all ${
                      selectedPhrase?.id === phrase.id
                        ? 'bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 shadow-sm'
                        : 'bg-gray-50 hover:bg-gray-100 border border-transparent'
                    } ${phrase.isEmergency ? 'border-l-4 border-l-red-400' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-medium text-gray-800">{phrase.text}</p>
                          {phrase.isEmergency && (
                            <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">Emergency</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{phrase.translation}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-600">
                            {phrase.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={(e) => { e.stopPropagation(); speakPhrase(phrase.text); }}
                          className="p-2 hover:bg-white rounded-lg transition text-gray-500"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); toggleFavorite(phrase.id); }}
                          className="p-2 hover:bg-white rounded-lg transition"
                        >
                          <Star className={`h-4 w-4 ${favorites.includes(phrase.id) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Right Column - Phrase Details */}
          <div className="bg-gray-50/30">
            {selectedPhrase ? (
              <div className="p-6">
                <div className={`rounded-xl p-5 ${selectedPhrase.isEmergency ? 'bg-red-50 border border-red-200' : 'bg-white shadow-sm'}`}>
                  {selectedPhrase.isEmergency && (
                    <div className="flex items-center gap-2 mb-4 bg-red-100 px-3 py-2 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      <span className="text-red-600 font-semibold text-sm">Emergency Phrase</span>
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-gray-800 mb-1">{selectedPhrase.text}</h3>
                  <p className="text-purple-600 text-sm mb-4">{selectedPhrase.translation}</p>

                  {/* Toggle Buttons */}
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => setShowVideo(false)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                        !showVideo ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      🖐️ Animation
                    </button>
                    <button
                      onClick={() => setShowVideo(true)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                        showVideo ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      🎬 Video
                    </button>
                  </div>

                  {/* Content */}
                  {!showVideo ? (
                    <HandAnimation 
                      handShape={selectedPhrase.handShape || "open"} 
                      steps={selectedPhrase.steps}
                      isPlaying={isAnimating}
                      onPlay={startAnimation}
                      onReset={() => setIsAnimating(false)}
                    />
                  ) : (
                    <YouTubeTutorial youtubeUrl={selectedPhrase.youtubeUrl} title={selectedPhrase.text} />
                  )}

                  {/* Usage */}
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-700 text-sm mb-1">📖 Usage</h4>
                    <p className="text-sm text-gray-600">{selectedPhrase.usage}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => speakPhrase(selectedPhrase.text)}
                      className="flex-1 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-white text-sm font-medium flex items-center justify-center gap-2"
                    >
                      <Volume2 className="h-4 w-4" /> Speak
                    </button>
                    <button
                      onClick={() => copyToClipboard(selectedPhrase.text, selectedPhrase.id)}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 text-sm font-medium flex items-center gap-2"
                    >
                      {copiedId === selectedPhrase.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copiedId === selectedPhrase.id ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                <MessageCircle className="h-16 w-16 text-gray-300 mb-4" />
                <p className="text-gray-500 font-medium">Select a phrase</p>
                <p className="text-sm text-gray-400 mt-1">Choose a phrase from the left to see details</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Stats */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
          <div className="flex gap-4">
            <span>📚 {phraseLibrary.length} phrases</span>
            <span>⭐ {favorites.length} favorites</span>
          </div>
          <div className="flex gap-3">
            <button className="text-purple-500 hover:text-purple-600 text-sm">View Favorites</button>
            <button className="text-red-500 hover:text-red-600 text-sm">Emergency Phrases</button>
          </div>
        </div>
      </div>
    </div>
  );
}