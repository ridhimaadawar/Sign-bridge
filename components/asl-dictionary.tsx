'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, Volume2, Star, Play, X, CheckCircle, Circle, RotateCcw } from 'lucide-react';
import { useRealHandDetection } from '@/hooks/useRealHandDetection';

interface ASLWord {
  id: string;
  word: string;
  sign: string;
  description: string;
  howTo: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  example: string;
}

const aslDictionary: ASLWord[] = [
  // Greetings
  { id: '1', word: 'Hello', sign: 'hello', description: 'A friendly greeting', howTo: 'Open your hand with fingers spread, palm facing outward. Wave slightly from side to side.', category: 'Greetings', difficulty: 'beginner', example: 'Hello! Nice to meet you.' },
  { id: '2', word: 'Goodbye', sign: 'goodbye', description: 'Farewell greeting', howTo: 'Wave your hand side to side, similar to saying goodbye verbally.', category: 'Greetings', difficulty: 'beginner', example: 'Goodbye! See you tomorrow.' },
  { id: '3', word: 'Thank You', sign: 'thank_you', description: 'Express gratitude', howTo: 'Place your flat hand on your chin, then move it forward and down.', category: 'Greetings', difficulty: 'beginner', example: 'Thank you for your help!' },
  { id: '4', word: 'Please', sign: 'please', description: 'Polite request', howTo: 'Place your flat hand on your chest and circle it clockwise.', category: 'Greetings', difficulty: 'beginner', example: 'Please help me with this.' },
  
  // Basic Responses
  { id: '5', word: 'Yes', sign: 'yes', description: 'Affirmative response', howTo: 'Make a fist and nod it up and down like a head nodding.', category: 'Responses', difficulty: 'beginner', example: 'Yes, I understand.' },
  { id: '6', word: 'No', sign: 'no', description: 'Negative response', howTo: 'Touch your index and middle fingers to your thumb, then snap them open.', category: 'Responses', difficulty: 'beginner', example: 'No, thank you.' },
  { id: '7', word: 'Good', sign: 'good', description: 'Approval or quality', howTo: 'Place your flat hand on your chin and move it down to your other hand.', category: 'Responses', difficulty: 'beginner', example: 'That is good!' },
  
  // Emotions
  { id: '8', word: 'Love', sign: 'love', description: 'Deep affection', howTo: 'Cross your arms over your chest, hands in fists.', category: 'Emotions', difficulty: 'intermediate', example: 'I love learning sign language!' },
  { id: '9', word: 'Sorry', sign: 'sorry', description: 'Apology or regret', howTo: 'Make a fist and circle it on your chest.', category: 'Emotions', difficulty: 'intermediate', example: 'I am sorry for the mistake.' },
  
  // Actions
  { id: '10', word: 'Help', sign: 'help', description: 'Request assistance', howTo: 'Place one fist on your open palm, then lift both hands together.', category: 'Actions', difficulty: 'beginner', example: 'Can you help me please?' },
  { id: '11', word: 'Stop', sign: 'stop', description: 'Cease action', howTo: 'Make a fist with one hand and chop it into the other open palm.', category: 'Actions', difficulty: 'beginner', example: 'Please stop right there.' },
];

const categories = ['All', 'Greetings', 'Responses', 'Emotions', 'Actions'];

export function ASLDictionary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedWord, setSelectedWord] = useState<ASLWord | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [practiceMode, setPracticeMode] = useState(false);
  const [currentPracticeWord, setCurrentPracticeWord] = useState<ASLWord | null>(null);
  const [practiceFeedback, setPracticeFeedback] = useState<{ type: 'correct' | 'incorrect' | null; message: string }>({ type: null, message: '' });
  const [showCamera, setShowCamera] = useState(false);
  
  const { gesture, isDetecting, isHandDetected, error, videoRef, canvasRef, startCamera, stopCamera } = useRealHandDetection();

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('dictionaryFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('dictionaryFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Check gesture for practice mode
  useEffect(() => {
    if (!practiceMode || !currentPracticeWord || !gesture) return;
    
    if (gesture.name === currentPracticeWord.sign) {
      setPracticeFeedback({ type: 'correct', message: `✅ Perfect! "${currentPracticeWord.word}" signed correctly!` });
      setTimeout(() => {
        setPracticeMode(false);
        setCurrentPracticeWord(null);
        setShowCamera(false);
        stopCamera();
        setPracticeFeedback({ type: null, message: '' });
      }, 2000);
    } else if (gesture.name !== 'unknown' && gesture.name !== currentPracticeWord.sign) {
      setPracticeFeedback({ type: 'incorrect', message: `❌ Try again! Show the sign for "${currentPracticeWord.word}"` });
      setTimeout(() => {
        setPracticeFeedback({ type: null, message: '' });
      }, 2000);
    }
  }, [gesture, practiceMode, currentPracticeWord, stopCamera]);

  const filteredWords = aslDictionary.filter(word => {
    const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          word.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || word.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'beginner': return 'bg-green-500/20 text-green-600';
      case 'intermediate': return 'bg-yellow-500/20 text-yellow-600';
      case 'advanced': return 'bg-red-500/20 text-red-600';
      default: return 'bg-gray-500/20 text-gray-600';
    }
  };

  const getGestureEmoji = (sign: string) => {
    const emojiMap: Record<string, string> = {
      hello: '👋', goodbye: '👋', thank_you: '🙏', please: '🙏',
      yes: '✌️', no: '👎', good: '👍', love: '❤️', sorry: '😔',
      help: '🆘', stop: '✋'
    };
    return emojiMap[sign] || '🖐️';
  };

  const startPractice = async (word: ASLWord) => {
    setCurrentPracticeWord(word);
    setPracticeMode(true);
    setPracticeFeedback({ type: null, message: '' });
    setShowCamera(true);
    await startCamera();
  };

  const stopPractice = () => {
    setPracticeMode(false);
    setCurrentPracticeWord(null);
    setShowCamera(false);
    stopCamera();
    setPracticeFeedback({ type: null, message: '' });
  };

  return (
    <div id="dictionary" className="w-full max-w-6xl mx-auto p-6 scroll-mt-24">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">📚 ASL Dictionary</h2>
          <p className="text-purple-100">Learn American Sign Language with detailed guides and examples</p>
          <p className="text-purple-200 text-sm mt-1">✨ Click any word to learn, save favorites, or practice with camera</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search words..."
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
            <div className="flex gap-2 flex-wrap">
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
          
          {searchTerm && (
            <p className="text-sm text-gray-500 mt-3">
              Found {filteredWords.length} word{filteredWords.length !== 1 ? 's' : ''} matching "{searchTerm}"
            </p>
          )}
        </div>

        {/* Main Content - Two Columns */}
        <div className="grid lg:grid-cols-2 gap-0">
          
          {/* Left Column - Word List */}
          <div className="border-r border-gray-100 max-h-[600px] overflow-y-auto">
            <div className="p-4 space-y-2">
              {filteredWords.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No words found</p>
                  <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="text-purple-500 text-sm mt-2">
                    Clear filters
                  </button>
                </div>
              ) : (
                filteredWords.map(word => (
                  <motion.div
                    key={word.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => setSelectedWord(word)}
                    className={`p-4 rounded-xl cursor-pointer transition-all ${
                      selectedWord?.id === word.id
                        ? 'bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 shadow-sm'
                        : 'bg-gray-50 hover:bg-gray-100 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{getGestureEmoji(word.sign)}</span>
                          <span className="font-semibold text-gray-800">{word.word}</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{word.description}</p>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={(e) => { e.stopPropagation(); startPractice(word); }}
                          className="p-2 hover:bg-white rounded-lg transition text-green-500"
                          title="Practice this sign"
                        >
                          <Play className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); toggleFavorite(word.id); }}
                          className="p-2 hover:bg-white rounded-lg transition"
                        >
                          <Star className={`h-4 w-4 ${favorites.includes(word.id) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} />
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getDifficultyColor(word.difficulty)}`}>
                        {word.difficulty}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-600">
                        {word.category}
                      </span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Right Column - Word Details */}
          <div className="bg-gray-50/30">
            {selectedWord ? (
              <div className="p-6">
                <div className="bg-white rounded-xl shadow-sm p-5">
                  <div className="text-center mb-4">
                    <div className="text-6xl mb-2">{getGestureEmoji(selectedWord.sign)}</div>
                    <h3 className="text-2xl font-bold text-gray-800">{selectedWord.word}</h3>
                    <p className="text-purple-600 text-sm">{selectedWord.description}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-amber-50 rounded-xl p-4">
                      <h4 className="font-semibold text-amber-700 mb-2">🤟 How to Sign</h4>
                      <p className="text-gray-700 text-sm">{selectedWord.howTo}</p>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-4">
                      <h4 className="font-semibold text-blue-700 mb-2">💬 Example Sentence</h4>
                      <p className="text-gray-700 text-sm">"{selectedWord.example}"</p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-700 mb-2">📖 Practice Tips</h4>
                      <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                        <li>Keep your hand visible and well-lit</li>
                        <li>Hold the sign steady for 1-2 seconds</li>
                        <li>Practice in front of a mirror</li>
                        <li>Use facial expressions to convey emotion</li>
                      </ul>
                    </div>

                    <button
                      onClick={() => startPractice(selectedWord)}
                      className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
                    >
                      <Play className="h-5 w-5" />
                      Practice This Sign
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                <BookOpen className="h-16 w-16 text-gray-300 mb-4" />
                <p className="text-gray-500 font-medium">Select a word</p>
                <p className="text-sm text-gray-400 mt-1">Choose a word from the left to see details</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Stats */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
          <div className="flex gap-4">
            <span>📚 {aslDictionary.length} signs</span>
            <span>⭐ {favorites.length} favorites</span>
          </div>
          <div>
            <span className="text-purple-500">💡 Tip: Click the star to save your favorite signs</span>
          </div>
        </div>
      </div>

      {/* Practice Mode Modal */}
      {practiceMode && currentPracticeWord && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Practice: {currentPracticeWord.word}</h3>
              <button onClick={stopPractice} className="text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <p className="text-gray-600 text-center mb-4">{currentPracticeWord.description}</p>
            
            {/* Camera Feed */}
            {showCamera && (
              <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-4">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ transform: "scaleX(-1)" }}
                />
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{ transform: "scaleX(-1)" }}
                />
                {isHandDetected && (
                  <div className="absolute top-2 right-2 bg-green-500/80 rounded-full px-2 py-1">
                    <span className="text-xs text-white">Hand Detected</span>
                  </div>
                )}
                {!isHandDetected && !isDetecting && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <p className="text-white text-sm">Show your hand to the camera</p>
                  </div>
                )}
                {isDetecting && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <div className="animate-pulse text-yellow-400">Loading camera...</div>
                  </div>
                )}
              </div>
            )}
            
            <div className="bg-amber-50 rounded-xl p-4 mb-4">
              <p className="text-sm text-amber-800 font-medium">How to sign:</p>
              <p className="text-sm text-amber-700 mt-1">{currentPracticeWord.howTo}</p>
            </div>
            
            {practiceFeedback.message && (
              <div className={`p-3 rounded-lg text-center mb-4 ${practiceFeedback.type === 'correct' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {practiceFeedback.message}
              </div>
            )}
            
            <button
              onClick={stopPractice}
              className="w-full py-2 bg-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-300 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}