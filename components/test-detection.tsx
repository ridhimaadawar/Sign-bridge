'use client';

import { useEffect, useRef, useState } from 'react';

export function TestDetection() {
  const [gesture, setGesture] = useState<string>('Waiting...');
  const [isHandDetected, setIsHandDetected] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let handLandmarker: any = null;
    let animationId: number;
    let streamRef: MediaStream | null = null;

    const init = async () => {
      try {
        // Start camera first
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 640, height: 480 }
        });
        streamRef = stream;
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        // Load MediaPipe
        const { HandLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
        
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
        );
        
        handLandmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
            delegate: "GPU"
          },
          numHands: 1,
          runningMode: "VIDEO"
        });

        console.log("MediaPipe loaded!");

        // Start detection loop
        const detect = () => {
          if (videoRef.current && handLandmarker && videoRef.current.videoWidth > 0) {
            const startTime = performance.now();
            const results = handLandmarker.detectForVideo(videoRef.current, startTime);
            
            if (results.landmarks && results.landmarks.length > 0) {
              setIsHandDetected(true);
              const landmarks = results.landmarks[0];
              
              // Calculate finger positions
              const fingers = [
                landmarks[4].x < landmarks[3].x ? 1 : 0,  // Thumb
                landmarks[8].y < landmarks[6].y ? 1 : 0,   // Index
                landmarks[12].y < landmarks[10].y ? 1 : 0, // Middle
                landmarks[16].y < landmarks[14].y ? 1 : 0, // Ring
                landmarks[20].y < landmarks[18].y ? 1 : 0  // Pinky
              ];
              
              // Recognize gesture
              let detected = "Unknown";
              const thumb = fingers[0];
              const index = fingers[1];
              const middle = fingers[2];
              const ring = fingers[3];
              const pinky = fingers[4];
              
              if (thumb === 1 && index === 1 && middle === 1 && ring === 1 && pinky === 1) {
                detected = "Hello (Open Hand)";
              } else if (thumb === 0 && index === 1 && middle === 1 && ring === 0 && pinky === 0) {
                detected = "Yes (Peace Sign)";
              } else if (thumb === 0 && index === 0 && middle === 0 && ring === 0 && pinky === 1) {
                detected = "No (Pinky Only)";
              } else if (thumb === 1 && index === 0 && middle === 0 && ring === 0 && pinky === 0) {
                detected = "Good (Thumbs Up)";
              } else if (thumb === 0 && index === 1 && middle === 1 && ring === 1 && pinky === 0) {
                detected = "Help (3 Fingers)";
              } else if (thumb === 0 && index === 0 && middle === 0 && ring === 0 && pinky === 0) {
                detected = "Stop (Fist)";
              } else {
                const count = fingers.filter(f => f === 1).length;
                detected = `${count} fingers up`;
              }
              
              setGesture(detected);
              
              // Draw landmarks on canvas - FIXED null checks
              const canvas = canvasRef.current;
              if (canvas && videoRef.current) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                  const videoWidth = videoRef.current.videoWidth;
                  const videoHeight = videoRef.current.videoHeight;
                  canvas.width = videoWidth;
                  canvas.height = videoHeight;
                  ctx.clearRect(0, 0, videoWidth, videoHeight);
                  
                  // Draw connections
                  const connections = [
                    [0,1], [1,2], [2,3], [3,4], // Thumb
                    [0,5], [5,6], [6,7], [7,8], // Index
                    [0,9], [9,10], [10,11], [11,12], // Middle
                    [0,13], [13,14], [14,15], [15,16], // Ring
                    [0,17], [17,18], [18,19], [19,20], // Pinky
                    [5,9], [9,13], [13,17] // Palm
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
                  
                  // Draw points
                  landmarks.forEach((point: any) => {
                    ctx.fillStyle = '#ff0000';
                    ctx.beginPath();
                    ctx.arc(point.x * videoWidth, point.y * videoHeight, 5, 0, 2 * Math.PI);
                    ctx.fill();
                  });
                }
              }
            } else {
              setIsHandDetected(false);
              setGesture("No hand detected");
              
              // Clear canvas - FIXED null check
              const canvas = canvasRef.current;
              if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                  ctx.clearRect(0, 0, canvas.width, canvas.height);
                }
              }
            }
          }
          animationId = requestAnimationFrame(detect);
        };
        
        detect();
      } catch (err) {
        console.error("Error:", err);
        setGesture("Error: " + (err as Error).message);
      }
    };

    init();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (streamRef) {
        streamRef.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Gesture Detection Test</h2>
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
      </div>
      
      <div className="bg-gray-800 rounded-xl p-4 text-center">
        <p className="text-gray-400 mb-1">Detected Gesture:</p>
        <p className={`text-2xl font-bold ${isHandDetected ? 'text-green-400' : 'text-yellow-400'}`}>
          {gesture}
        </p>
      </div>
      
      <div className="mt-4 bg-blue-500/10 rounded-xl p-4">
        <h3 className="font-semibold mb-2">Try these gestures:</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>✋ Open hand → Hello</div>
          <div>✌️ Peace sign → Yes</div>
          <div>👍 Thumbs up → Good</div>
          <div>✊ Fist → Stop</div>
          <div>🤟 Three fingers → Help</div>
          <div>🖐️ Pinky only → No</div>
        </div>
      </div>
    </div>
  );
}