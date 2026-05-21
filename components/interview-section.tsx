'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, Trophy, Target, Clock, 
  HelpCircle, Camera, Award, Zap, XCircle, SkipForward, BookOpen,
  Star, Gem, Sword, Shield, Crown, Flame, Medal, Sparkles,
  Volume2, Mic, Send, RefreshCw, AlertCircle, ChevronRight
} from "lucide-react";

// ---------- GAME COMPONENTS ----------

// Modern Gesture Feedback Component
function GestureFeedbackCard({ status, gestureName, expectedGesture, confidence }: any) {
  const getStatusConfig = () => {
    switch(status) {
      case 'matched':
        return { icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'Correct! Great job!' };
      case 'incorrect':
        return { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', text: `Incorrect! Expected: ${expectedGesture}` };
      case 'detecting':
        return { icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'Analyzing your gesture...' };
      case 'hint':
        return { icon: HelpCircle, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: '💡 Keep practicing!' };
      default:
        return { icon: Camera, color: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/30', text: 'Show your gesture to the camera' };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`rounded-xl border ${config.border} ${config.bg} p-4`}
    >
      <div className="flex items-center gap-3">
        <div className={`${status === 'detecting' ? 'animate-pulse' : ''}`}>
          <Icon className={`h-6 w-6 ${config.color}`} />
        </div>
        <div className="flex-1">
          <p className={`font-medium ${config.color}`}>{config.text}</p>
          {gestureName && status !== 'idle' && status !== 'detecting' && (
            <p className="text-sm text-gray-400 mt-1">You showed: {gestureName}</p>
          )}
          {confidence > 0 && status === 'detecting' && (
            <div className="mt-2 h-1.5 w-32 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full transition-all duration-300"
                style={{ width: `${confidence * 100}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Modern Streak Counter
function StreakMeter({ streak, bestStreak }: { streak: number; bestStreak: number }) {
  const getStreakEmoji = () => {
    if (streak >= 10) return '👑';
    if (streak >= 5) return '⚡';
    if (streak >= 3) return '🔥';
    return '💪';
  };

  const getStreakColor = () => {
    if (streak >= 10) return 'from-purple-500 to-pink-500';
    if (streak >= 5) return 'from-orange-500 to-red-500';
    if (streak >= 3) return 'from-yellow-500 to-orange-500';
    return 'from-gray-500 to-gray-400';
  };

  return (
    <div className="relative">
      <div className={`bg-gradient-to-r ${getStreakColor()} rounded-xl p-3 min-w-[130px]`}>
        <div className="flex items-center gap-2">
          <div className="text-2xl">{getStreakEmoji()}</div>
          <div>
            <p className="text-2xl font-bold text-white">{streak}</p>
            <p className="text-xs text-white/80">Current Streak</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-xs text-white/80">Best</p>
            <p className="text-xl font-bold text-white">{bestStreak}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Modern Level Card
function LevelCard({ level, xp, nextLevelXp }: { level: number; xp: number; nextLevelXp: number }) {
  const progress = (xp / nextLevelXp) * 100;
  const levelTitles = ['Novice', 'Learner', 'Apprentice', 'Adept', 'Master', 'Legend', 'Grandmaster'];
  const currentTitle = levelTitles[Math.min(level - 1, levelTitles.length - 1)];

  return (
    <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-xl p-3">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-yellow-400" />
          <span className="font-bold text-yellow-400">Level {level}</span>
          <span className="text-xs text-gray-400">{currentTitle}</span>
        </div>
        <div className="flex items-center gap-1">
          <Gem className="h-3 w-3 text-purple-400" />
          <span className="text-sm font-medium text-purple-400">{xp} XP</span>
        </div>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-xs text-gray-500 mt-1">{nextLevelXp - xp} XP to next level</p>
    </div>
  );
}

// Question Card
function QuestionCard({ question, index, total, expectedGesture }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 rounded-xl p-5 text-center border border-purple-500/30"
    >
      <div className="flex items-center justify-between mb-3 text-sm">
        <span className="text-gray-400">Question {index + 1}/{total}</span>
        <span className="text-purple-300">🎯 Expected: {expectedGesture}</span>
      </div>
      <p className="text-xl md:text-2xl font-bold text-white mb-3">{question}</p>
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/20 rounded-full">
        <Target className="h-3 w-3 text-purple-300" />
        <span className="text-xs text-purple-300">Make the sign to answer</span>
      </div>
    </motion.div>
  );
}

// Questions Data
const domainQuestions: Record<string, any[]> = {
  'IT/Software': [
    { id: 1, text: "How do you say 'Hello'?", expectedGesture: 'hello', phrase: "Hello! Nice to meet you", hint: "Wave your open hand like saying hello", xp: 10 },
    { id: 2, text: "Are you confident in your skills?", expectedGesture: 'yes', phrase: "Yes, I am confident", hint: "Peace sign (two fingers up) means YES", xp: 10 },
    { id: 3, text: "Do you need help with the code?", expectedGesture: 'help', phrase: "Yes, I need assistance", hint: "Three fingers up means HELP", xp: 15 },
    { id: 4, text: "Should we stop the deployment?", expectedGesture: 'stop', phrase: "Stop the deployment", hint: "Make a fist = STOP", xp: 15 },
    { id: 5, text: "Is the solution good?", expectedGesture: 'good', phrase: "Yes, it's good", hint: "Thumbs up = GOOD", xp: 10 },
  ],
  'Medical/Healthcare': [
    { id: 1, text: "Are you in pain?", expectedGesture: 'yes', phrase: "Yes, I'm in pain", hint: "Peace sign means YES", xp: 10 },
    { id: 2, text: "Do you need emergency help?", expectedGesture: 'help', phrase: "Emergency! Need help", hint: "Three fingers = HELP", xp: 15 },
    { id: 3, text: "Is the patient stable?", expectedGesture: 'good', phrase: "Yes, stable", hint: "Thumbs up = GOOD", xp: 10 },
    { id: 4, text: "Should we stop the medication?", expectedGesture: 'stop', phrase: "Stop medication", hint: "Fist = STOP", xp: 15 },
  ],
  'HR/Behavioral': [
    { id: 1, text: "Are you a team player?", expectedGesture: 'yes', phrase: "Yes, I work well in teams", hint: "Peace sign = YES", xp: 10 },
    { id: 2, text: "Can you handle pressure?", expectedGesture: 'yes', phrase: "Yes, I handle pressure", hint: "Peace sign = YES", xp: 10 },
    { id: 3, text: "Would you like to stop?", expectedGesture: 'stop', phrase: "Stop", hint: "Fist = STOP", xp: 15 },
  ],
  'Customer Support': [
    { id: 1, text: "Can I help you?", expectedGesture: 'help', phrase: "Yes, please help", hint: "Three fingers = HELP", xp: 10 },
    { id: 2, text: "Are you satisfied?", expectedGesture: 'good', phrase: "Yes, satisfied", hint: "Thumbs up = GOOD", xp: 10 },
    { id: 3, text: "Should I stop?", expectedGesture: 'stop', phrase: "Stop", hint: "Fist = STOP", xp: 15 },
  ],
  'Emergency': [
    { id: 1, text: "Emergency! Need help!", expectedGesture: 'help', phrase: "HELP!", hint: "Three fingers = HELP", xp: 20 },
    { id: 2, text: "Is it safe?", expectedGesture: 'stop', phrase: "Stop! Not safe", hint: "Fist = STOP", xp: 20 },
  ],
};

const gestureNames: Record<string, string> = {
  hello: 'Hello 👋',
  yes: 'Yes ✅',
  no: 'No ❌',
  help: 'Help 🆘',
  good: 'Good 👍',
  stop: 'Stop ✋',
};

export default function InterviewSectionFixed() {
  // Game State
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedbackStatus, setFeedbackStatus] = useState('idle');
  const [detectedGesture, setDetectedGesture] = useState<string | null>(null);
  const [isHandDetected, setIsHandDetected] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState('');
  const [canAnswer, setCanAnswer] = useState(true); // Prevent multiple answers
  const [showHandGuide, setShowHandGuide] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [detectionConfidence, setDetectionConfidence] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const handLandmarkerRef = useRef<any>(null);
  const animationIdRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const lastGestureRef = useRef<string | null>(null); // Track last gesture to avoid duplicate checks

  const currentQuestion = selectedDomain ? domainQuestions[selectedDomain][currentIndex] : null;
  const totalQuestions = selectedDomain ? domainQuestions[selectedDomain].length : 0;
  const progress = ((currentIndex) / totalQuestions) * 100;
  const nextLevelXp = level * 100;

  // Timer
  const startTimer = useCallback(() => {
    setTimeLeft(30);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  // Handle timeout
  useEffect(() => {
    if (timeLeft === 0 && selectedDomain && feedbackStatus !== 'matched' && canAnswer) {
      setFeedbackStatus('incorrect');
      setFeedbackMessage(`⏰ Time's up! Expected: ${gestureNames[currentQuestion?.expectedGesture]}`);
      setStreak(0);
      setCanAnswer(false);
      
      setTimeout(() => {
        if (currentIndex + 1 < totalQuestions) {
          setCurrentIndex(prev => prev + 1);
          setFeedbackStatus('idle');
          setDetectedGesture(null);
          setCanAnswer(true);
          lastGestureRef.current = null;
          startTimer();
        } else {
          endInterview();
        }
      }, 2000);
    }
  }, [timeLeft, selectedDomain, feedbackStatus, canAnswer, currentQuestion, currentIndex, totalQuestions, startTimer]);

  // Handle correct answer
  const handleCorrect = useCallback(() => {
    if (!canAnswer) return;
    
    const points = currentQuestion?.xp || 10;
    const newScore = score + points;
    const xpGained = points;
    
    setScore(newScore);
    setXp(prev => prev + xpGained);
    
    const newStreak = streak + 1;
    setStreak(newStreak);
    if (newStreak > bestStreak) setBestStreak(newStreak);
    
    setFeedbackStatus('matched');
    setFeedbackMessage(`✅ Correct! +${points} points! +${xpGained} XP`);
    setCanAnswer(false);
    
    // Celebration message based on streak
    if (newStreak === 3) {
      setCelebrationMessage('3 in a row! On Fire! 🔥');
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 1500);
    } else if (newStreak === 5) {
      setCelebrationMessage('5 in a row! Unstoppable! ⚡');
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 1500);
    } else if (newStreak === 10) {
      setCelebrationMessage('10 in a row! Legendary! 👑');
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 1500);
    } else {
      setCelebrationMessage('Correct! 🎉');
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 1000);
    }
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    setTimeout(() => {
      if (currentIndex + 1 < totalQuestions) {
        setCurrentIndex(prev => prev + 1);
        setFeedbackStatus('idle');
        setDetectedGesture(null);
        setCanAnswer(true);
        lastGestureRef.current = null;
        startTimer();
      } else {
        setFeedbackMessage(`🏆 INTERVIEW COMPLETE! Final Score: ${newScore} | XP: ${xp + xpGained} 🏆`);
        setTimeout(() => endInterview(), 3000);
      }
    }, 1500);
  }, [currentQuestion, score, streak, bestStreak, xp, currentIndex, totalQuestions, startTimer, canAnswer]);

  // Handle incorrect answer
  const handleIncorrect = useCallback(() => {
    if (!canAnswer) return;
    
    setFeedbackStatus('incorrect');
    setFeedbackMessage(`❌ Incorrect! Expected: ${gestureNames[currentQuestion?.expectedGesture]}`);
    setStreak(0);
    setCanAnswer(false);
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    setTimeout(() => {
      if (currentIndex + 1 < totalQuestions) {
        setCurrentIndex(prev => prev + 1);
        setFeedbackStatus('idle');
        setDetectedGesture(null);
        setCanAnswer(true);
        lastGestureRef.current = null;
        startTimer();
      } else {
        endInterview();
      }
    }, 2000);
  }, [currentIndex, totalQuestions, currentQuestion, startTimer, canAnswer]);

  // Skip question
  const skipQuestion = useCallback(() => {
    if (!canAnswer) return;
    
    if (timerRef.current) clearInterval(timerRef.current);
    setFeedbackStatus('incorrect');
    setFeedbackMessage(`⏭️ Skipped! Expected: ${gestureNames[currentQuestion?.expectedGesture]}`);
    setStreak(0);
    setCanAnswer(false);
    
    setTimeout(() => {
      if (currentIndex + 1 < totalQuestions) {
        setCurrentIndex(prev => prev + 1);
        setFeedbackStatus('idle');
        setDetectedGesture(null);
        setCanAnswer(true);
        lastGestureRef.current = null;
        startTimer();
      } else {
        endInterview();
      }
    }, 1500);
  }, [currentIndex, totalQuestions, currentQuestion, startTimer, canAnswer]);

  const endInterview = () => {
    setSelectedDomain(null);
    setCurrentIndex(0);
    setScore(0);
    setXp(0);
    setStreak(0);
    setFeedbackStatus('idle');
    setDetectedGesture(null);
    setCanAnswer(true);
    lastGestureRef.current = null;
    if (timerRef.current) clearInterval(timerRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  // Initialize camera and hand detection
  useEffect(() => {
    if (!selectedDomain) return;
    
    const init = async () => {
      try {
        setCameraError(null);
        setCanAnswer(true);
        lastGestureRef.current = null;
        
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setCameraError("Your browser doesn't support camera access");
          return;
        }
        
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 640, height: 480 }
        }).catch((err) => {
          if (err.name === 'NotAllowedError') {
            setCameraError("Camera permission denied. Click the camera icon in the address bar and allow access.");
          } else if (err.name === 'NotFoundError') {
            setCameraError("No camera found on your device");
          } else {
            setCameraError(`Camera error: ${err.message}`);
          }
          throw err;
        });
        
        streamRef.current = stream;
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        
        const { HandLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
        
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
        );
        
        const handLandmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
            delegate: "GPU"
          },
          numHands: 1,
          runningMode: "VIDEO"
        });
        
        handLandmarkerRef.current = handLandmarker;
        
        const detect = () => {
          if (!videoRef.current || !handLandmarkerRef.current || !videoRef.current.videoWidth) {
            animationIdRef.current = requestAnimationFrame(detect);
            return;
          }
          
          const startTime = performance.now();
          const results = handLandmarkerRef.current.detectForVideo(videoRef.current, startTime);
          
          if (results.landmarks && results.landmarks.length > 0) {
            setIsHandDetected(true);
            const landmarks = results.landmarks[0];
            
            const fingers = [
              landmarks[4].x < landmarks[3].x ? 1 : 0,
              landmarks[8].y < landmarks[6].y ? 1 : 0,
              landmarks[12].y < landmarks[10].y ? 1 : 0,
              landmarks[16].y < landmarks[14].y ? 1 : 0,
              landmarks[20].y < landmarks[18].y ? 1 : 0
            ];
            
            let gestureName = "unknown";
            const [thumb, index, middle, ring, pinky] = fingers;
            
            if (thumb === 1 && index === 1 && middle === 1 && ring === 1 && pinky === 1) gestureName = "hello";
            else if (thumb === 0 && index === 1 && middle === 1 && ring === 0 && pinky === 0) gestureName = "yes";
            else if (thumb === 0 && index === 0 && middle === 0 && ring === 0 && pinky === 1) gestureName = "no";
            else if (thumb === 1 && index === 0 && middle === 0 && ring === 0 && pinky === 0) gestureName = "good";
            else if (thumb === 0 && index === 1 && middle === 1 && ring === 1 && pinky === 0) gestureName = "help";
            else if (thumb === 0 && index === 0 && middle === 0 && ring === 0 && pinky === 0) gestureName = "stop";
            
            setDetectedGesture(gestureName);
            
            // Calculate confidence
            const confidence = Math.min(0.95, 0.6 + (fingers.filter(f => f === 1).length / 10));
            setDetectionConfidence(confidence);
            
            // Check if gesture matches expected answer
            // Only check if we can answer and gesture is not unknown and different from last checked
            if (canAnswer && feedbackStatus === 'idle' && gestureName !== 'unknown' && gestureName !== lastGestureRef.current && currentQuestion) {
              lastGestureRef.current = gestureName;
              setFeedbackStatus('detecting');
              
              // Short delay to show detection
              setTimeout(() => {
                if (gestureName === currentQuestion.expectedGesture) {
                  handleCorrect();
                } else {
                  handleIncorrect();
                }
              }, 500);
            }
            
            // Draw landmarks
            const canvas = canvasRef.current;
            if (canvas && videoRef.current) {
              const ctx = canvas.getContext('2d');
              if (ctx) {
                const videoWidth = videoRef.current.videoWidth;
                const videoHeight = videoRef.current.videoHeight;
                canvas.width = videoWidth;
                canvas.height = videoHeight;
                ctx.clearRect(0, 0, videoWidth, videoHeight);
                
                const connections = [
                  [0,1], [1,2], [2,3], [3,4], [0,5], [5,6], [6,7], [7,8],
                  [0,9], [9,10], [10,11], [11,12], [0,13], [13,14], [14,15], [15,16],
                  [0,17], [17,18], [18,19], [19,20], [5,9], [9,13], [13,17]
                ];
                
                ctx.strokeStyle = '#00ff00';
                ctx.lineWidth = 2;
                
                connections.forEach(conn => {
                  const start = landmarks[conn[0]];
                  const end = landmarks[conn[1]];
                  if (start && end) {
                    ctx.beginPath();
                    ctx.moveTo(start.x * videoWidth, start.y * videoHeight);
                    ctx.lineTo(end.x * videoWidth, end.y * videoHeight);
                    ctx.stroke();
                  }
                });
                
                landmarks.forEach((point: any) => {
                  ctx.fillStyle = '#ff0000';
                  ctx.beginPath();
                  ctx.arc(point.x * videoWidth, point.y * videoHeight, 4, 0, 2 * Math.PI);
                  ctx.fill();
                });
              }
            }
          } else {
            setIsHandDetected(false);
            setDetectedGesture(null);
            setDetectionConfidence(0);
            
            const canvas = canvasRef.current;
            if (canvas) {
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
              }
            }
          }
          
          animationIdRef.current = requestAnimationFrame(detect);
        };
        
        detect();
        startTimer();
      } catch (err) {
        console.error("Camera error:", err);
      }
    };
    
    init();
    
    return () => {
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [selectedDomain, currentQuestion, canAnswer, feedbackStatus, handleCorrect, handleIncorrect, startTimer]);

  // Update level based on XP
  useEffect(() => {
    const newLevel = Math.floor(xp / 100) + 1;
    if (newLevel !== level) setLevel(newLevel);
  }, [xp, level]);

  // Domain selection screen
  if (!selectedDomain) {
    return (
      <div className="w-full max-w-4xl mx-auto p-6">
        <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-2xl backdrop-blur-sm p-8">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🎮</div>
            <h2 className="text-3xl font-bold text-white mb-2">ASL Interview Game</h2>
            <p className="text-gray-300">Choose a domain to test your sign language skills</p>
            <p className="text-sm text-purple-300 mt-2">✨ Earn points, build streaks, and level up! ✨</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.keys(domainQuestions).map(domain => {
              const icons: Record<string, string> = {
                'IT/Software': '💻',
                'Medical/Healthcare': '🏥',
                'HR/Behavioral': '👥',
                'Customer Support': '🎧',
                'Emergency': '🚨'
              };
              return (
                <motion.button
                  key={domain}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedDomain(domain);
                    setCurrentIndex(0);
                    setScore(0);
                    setXp(0);
                    setStreak(0);
                    setFeedbackStatus('idle');
                    setCanAnswer(true);
                    lastGestureRef.current = null;
                    setCameraError(null);
                  }}
                  className="p-5 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 transition-all border border-purple-500/30 text-center group"
                >
                  <div className="text-4xl mb-2">{icons[domain] || '🎯'}</div>
                  <div className="font-semibold text-white">{domain}</div>
                  <div className="text-xs text-gray-400 mt-1">{domainQuestions[domain].length} questions</div>
                  <div className="text-xs text-purple-400 mt-2 opacity-0 group-hover:opacity-100 transition">Start Game →</div>
                </motion.button>
              );
            })}
          </div>
          
          <div className="mt-6 p-4 bg-purple-500/10 rounded-xl text-center">
            <p className="text-sm text-purple-300">💡 How to play: Make the correct hand gesture before time runs out!</p>
          </div>
        </div>
      </div>
    );
  }

  // Game screen
  return (
    <div className="w-full max-w-4xl mx-auto p-6 relative">
      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl px-8 py-4 shadow-2xl"
          >
            <p className="text-2xl font-bold text-white">{celebrationMessage}</p>
          </motion.div>
        </div>
      )}

      <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-2xl backdrop-blur-sm p-6">
        
        {/* Header Section */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <LevelCard level={level} xp={xp} nextLevelXp={nextLevelXp} />
          <StreakMeter streak={streak} bestStreak={bestStreak} />
          <div className="bg-black/30 rounded-xl px-4 py-2 text-center">
            <p className="text-xs text-gray-400">Score</p>
            <p className="text-2xl font-bold text-yellow-400">{score}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Interview Progress</span>
            <span className="text-gray-400">{currentIndex + 1}/{totalQuestions}</span>
          </div>
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Timer */}
        <div className="flex justify-end mb-4">
          <div className={`flex items-center gap-2 bg-black/30 rounded-xl px-4 py-2 ${timeLeft <= 10 ? 'animate-pulse' : ''}`}>
            <Clock className={`h-4 w-4 ${timeLeft <= 10 ? 'text-red-400' : 'text-cyan-400'}`} />
            <span className={`font-mono font-bold text-xl ${timeLeft <= 10 ? 'text-red-400' : 'text-cyan-400'}`}>
              {timeLeft}s
            </span>
          </div>
        </div>

        {/* Camera Feed */}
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
          
          {/* Camera Error Overlay */}
          {cameraError && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/90 z-30">
              <div className="text-center p-6 max-w-sm">
                <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-red-400 mb-2">Camera Error</h3>
                <p className="text-sm text-gray-300 mb-4">{cameraError}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-purple-500 rounded-lg text-white text-sm"
                >
                  Refresh Page
                </button>
              </div>
            </div>
          )}
          
          {/* Status Indicators */}
          {!cameraError && (
            <>
              {isHandDetected && (
                <div className="absolute top-2 right-2 bg-green-500/80 rounded-full px-2 py-1 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-white" />
                  <span className="text-xs text-white">Hand Detected</span>
                </div>
              )}
              
              {detectionConfidence > 0.5 && (
                <div className="absolute bottom-2 right-2 bg-black/50 rounded-full px-2 py-1">
                  <span className="text-xs text-green-400">{Math.round(detectionConfidence * 100)}% confidence</span>
                </div>
              )}
              
              {!isHandDetected && !cameraError && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <div className="text-center">
                    <Camera className="h-8 w-8 text-white mx-auto mb-2" />
                    <p className="text-white text-sm">Show your hand to the camera</p>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Hand Guide Overlay */}
          {showHandGuide && currentQuestion && !cameraError && (
            <div className="absolute inset-0 bg-black/90 flex items-center justify-center z-20">
              <div className="text-center p-6 max-w-sm">
                <div className="text-6xl mb-4">
                  {currentQuestion.expectedGesture === 'hello' && '✋'}
                  {currentQuestion.expectedGesture === 'yes' && '✌️'}
                  {currentQuestion.expectedGesture === 'no' && '🖐️'}
                  {currentQuestion.expectedGesture === 'help' && '🤟'}
                  {currentQuestion.expectedGesture === 'good' && '👍'}
                  {currentQuestion.expectedGesture === 'stop' && '✊'}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">How to sign "{gestureNames[currentQuestion.expectedGesture]}"</h3>
                <p className="text-gray-300 text-sm">{currentQuestion.hint}</p>
                <button
                  onClick={() => setShowHandGuide(false)}
                  className="mt-4 px-4 py-2 bg-purple-500 rounded-lg text-white text-sm"
                >
                  Got it!
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Question Card */}
        {currentQuestion && (
          <QuestionCard 
            question={currentQuestion.text}
            index={currentIndex}
            total={totalQuestions}
            expectedGesture={gestureNames[currentQuestion.expectedGesture]}
          />
        )}

        {/* Detected Gesture Display */}
        <div className="bg-black/30 rounded-xl p-3 mb-4 text-center">
          <p className="text-xs text-gray-400 mb-1">Your detected gesture:</p>
          <p className="text-lg font-semibold">
            {feedbackStatus === 'detecting' ? (
              <span className="text-yellow-400 animate-pulse">🔍 Analyzing...</span>
            ) : detectedGesture ? (
              <span className="text-green-400">{gestureNames[detectedGesture] || detectedGesture}</span>
            ) : (
              <span className="text-gray-500">👋 Waiting for gesture...</span>
            )}
          </p>
        </div>

        {/* Feedback Card */}
        <GestureFeedbackCard 
          status={feedbackStatus}
          gestureName={detectedGesture ? gestureNames[detectedGesture] : null}
          expectedGesture={gestureNames[currentQuestion?.expectedGesture]}
          confidence={detectionConfidence}
        />

        {/* Feedback Message */}
        {feedbackMessage && (
          <div className={`mt-3 p-3 rounded-xl text-center text-sm ${
            feedbackStatus === 'matched' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}>
            {feedbackMessage}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => setShowHandGuide(true)}
            disabled={!!cameraError}
            className="flex-1 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <HelpCircle className="h-4 w-4" />
            Hand Guide
          </button>
          
          <button
            onClick={skipQuestion}
            disabled={!canAnswer || feedbackStatus === 'matched' || !!cameraError}
            className="flex-1 px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <SkipForward className="h-4 w-4" />
            Skip Question
          </button>
        </div>

        {/* Hint Button */}
        <button
          onClick={() => {
            setFeedbackStatus('hint');
            setFeedbackMessage(`💡 Hint: ${currentQuestion?.hint}`);
            setTimeout(() => {
              if (feedbackStatus === 'hint') {
                setFeedbackStatus('idle');
                setFeedbackMessage('');
              }
            }, 4000);
          }}
          disabled={!!cameraError}
          className="w-full mt-3 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <HelpCircle className="h-4 w-4" />
          Show Hint
        </button>

        {/* Exit Button */}
        <button
          onClick={endInterview}
          className="w-full mt-3 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition"
        >
          Exit Game
        </button>
      </div>
    </div>
  );
}