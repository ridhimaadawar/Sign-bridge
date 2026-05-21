'use client';

import { useEffect, useRef, useState } from 'react';
import { useRealHandDetection } from '@/hooks/useRealHandDetection';

const gestureMap: Record<string, { name: string; icon: string; color: string }> = {
  hello: { name: 'Hello', icon: '👋', color: '#4ecdc4' },
  yes: { name: 'Yes', icon: '✌️', color: '#96ceb4' },
  no: { name: 'No', icon: '👎', color: '#ff6b6b' },
  help: { name: 'Help', icon: '🆘', color: '#feca57' },
  good: { name: 'Good', icon: '👍', color: '#48dbfb' },
  stop: { name: 'Stop', icon: '✋', color: '#ff9ff3' },
  one: { name: 'One', icon: '☝️', color: '#f368e0' },
  two: { name: 'Two', icon: '✌️', color: '#ff9f43' },
  three: { name: 'Three', icon: '🤟', color: '#10ac84' },
  four: { name: 'Four', icon: '🖖', color: '#ee5a24' }
};

export function LiveDemoFixed() {
  const [translatedText, setTranslatedText] = useState('');
  const [lastGesture, setLastGesture] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  
  const { gesture, isDetecting, isHandDetected, error, videoRef, canvasRef, startCamera, stopCamera } = useRealHandDetection();

  const handleStartCamera = async () => {
    setShowCamera(true);
    await startCamera();
  };

  const handleStopCamera = () => {
    stopCamera();
    setShowCamera(false);
    setTranslatedText('');
  };

  // Update translation when gesture changes
  useEffect(() => {
    if (gesture && gesture.name !== lastGesture && showCamera) {
      const gestureInfo = gestureMap[gesture.name] || { name: gesture.name, icon: '🖐️', color: '#aaa' };
      setTranslatedText(`${gestureInfo.icon} ${gestureInfo.name}`);
      setLastGesture(gesture.name);
      
      // Clear after 3 seconds
      const timer = setTimeout(() => {
        setTranslatedText('');
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [gesture, lastGesture, showCamera]);

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6 backdrop-blur-sm">
        <h2 className="text-2xl font-bold mb-4 text-center">Live ASL Recognition</h2>
        
        {/* Camera Feed */}
        <div className="relative rounded-xl overflow-hidden bg-black aspect-video mb-4">
          {showCamera ? (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
                style={{ transform: "scaleX(-1)" }}
              />
              <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full pointer-events-none"
                style={{ transform: "scaleX(-1)" }}
              />
              {/* Overlay for detection */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <span className="text-white text-sm">
                    {isDetecting ? '🤖 Loading AI...' : isHandDetected ? '✋ Hand detected' : '👋 Show a gesture'}
                  </span>
                  {gesture && (
                    <span className="text-green-400 font-bold animate-pulse">
                      {gestureMap[gesture.name]?.icon || '🖐️'} {gestureMap[gesture.name]?.name || gesture.name}
                    </span>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900">
              <div className="text-center">
                <div className="text-6xl mb-4">📷</div>
                <p className="text-gray-400 mb-4">Camera is off</p>
                <button
                  onClick={handleStartCamera}
                  className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Start Camera
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Translation Output */}
        <div className="bg-black/30 rounded-xl p-4 mb-4">
          <p className="text-sm text-gray-400 mb-1">Translation Output</p>
          <div className="min-h-[60px]">
            {translatedText ? (
              <p className="text-2xl font-bold text-green-400">{translatedText}</p>
            ) : (
              <p className="text-gray-500">Show a sign to the camera to see translation</p>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-500/10 rounded-xl p-4">
          <h3 className="font-semibold mb-2">How to use:</h3>
          <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
            <li>Click "Start Camera" to enable your webcam</li>
            <li>Position your hand clearly in front of the camera</li>
            <li>Make ASL gestures - the system will detect and translate them</li>
            <li>Hold the gesture steady for 1-2 seconds for best results</li>
          </ol>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-300 text-sm">
            ⚠️ {error}
          </div>
        )}

        {showCamera && (
          <button
            onClick={handleStopCamera}
            className="mt-4 w-full px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition"
          >
            Stop Camera
          </button>
        )}
      </div>
    </div>
  );
}