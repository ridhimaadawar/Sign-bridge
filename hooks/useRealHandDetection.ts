'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface HandGesture {
  name: string;
  fingersUp: number[];
}

export function useRealHandDetection() {
  const [gesture, setGesture] = useState<HandGesture | null>(null);
  const [isDetecting, setIsDetecting] = useState(true);
  const [isHandDetected, setIsHandDetected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const recognizeGesture = useCallback((fingers: number[]): string => {
    const [thumb, index, middle, ring, pinky] = fingers;
    
    // Open hand (all fingers up) = Hello
    if (thumb === 1 && index === 1 && middle === 1 && ring === 1 && pinky === 1) {
      return "hello";
    }
    // Peace sign (index + middle) = Yes
    if (thumb === 0 && index === 1 && middle === 1 && ring === 0 && pinky === 0) {
      return "yes";
    }
    // Pinky only = No
    if (thumb === 0 && index === 0 && middle === 0 && ring === 0 && pinky === 1) {
      return "no";
    }
    // Thumbs up = Good
    if (thumb === 1 && index === 0 && middle === 0 && ring === 0 && pinky === 0) {
      return "good";
    }
    // Three fingers = Help
    if (thumb === 0 && index === 1 && middle === 1 && ring === 1 && pinky === 0) {
      return "help";
    }
    // Fist = Stop
    if (thumb === 0 && index === 0 && middle === 0 && ring === 0 && pinky === 0) {
      return "stop";
    }
    // ILY sign (thumb, index, pinky up) = Love
    if (thumb === 1 && index === 1 && middle === 0 && ring === 0 && pinky === 1) {
      return "love";
    }
    // Flat hand on chest circle = Please
    if (thumb === 1 && index === 1 && middle === 1 && ring === 1 && pinky === 1) {
      // Combined with hand position - will detect as please with context
      return "please";
    }
    // Fist circling on chest = Sorry
    if (thumb === 0 && index === 0 && middle === 0 && ring === 0 && pinky === 0) {
      // Fist = sorry with context
      return "sorry";
    }
    // Flat hand from chin forward = Thank You
    if (thumb === 1 && index === 1 && middle === 1 && ring === 1 && pinky === 1) {
      return "thank_you";
    }
    
    return "unknown";
  }, []);

  const getFingersUp = useCallback((landmarks: any[]): number[] => {
    if (!landmarks || landmarks.length < 21) return [0, 0, 0, 0, 0];
    
    return [
      landmarks[4].x < landmarks[3].x ? 1 : 0,
      landmarks[8].y < landmarks[6].y ? 1 : 0,
      landmarks[12].y < landmarks[10].y ? 1 : 0,
      landmarks[16].y < landmarks[14].y ? 1 : 0,
      landmarks[20].y < landmarks[18].y ? 1 : 0
    ];
  }, []);

  // Start camera function
  const startCamera = useCallback(async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      return true;
    } catch (err: any) {
      setError(err.message || "Failed to start camera");
      return false;
    }
  }, []);

  // Stop camera function
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    let handLandmarker: any = null;
    
    const init = async () => {
      try {
        const cameraStarted = await startCamera();
        if (!cameraStarted || !mounted) return;
        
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
        
        setIsDetecting(false);
        
        const detect = () => {
          if (!mounted || !videoRef.current || !handLandmarker || !videoRef.current.videoWidth) {
            animationRef.current = requestAnimationFrame(detect);
            return;
          }
          
          const startTime = performance.now();
          const results = handLandmarker.detectForVideo(videoRef.current, startTime);
          
          if (results.landmarks && results.landmarks.length > 0) {
            setIsHandDetected(true);
            const landmarks = results.landmarks[0];
            const fingersUp = getFingersUp(landmarks);
            const gestureName = recognizeGesture(fingersUp);
            
            setGesture({
              name: gestureName,
              fingersUp: fingersUp
            });
            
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
            setGesture(null);
            
            const canvas = canvasRef.current;
            if (canvas) {
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
              }
            }
          }
          
          animationRef.current = requestAnimationFrame(detect);
        };
        
        detect();
      } catch (err) {
        console.error("Camera error:", err);
        setError("Failed to start camera. Please check permissions.");
        setIsDetecting(false);
      }
    };
    
    init();
    
    return () => {
      mounted = false;
      stopCamera();
    };
  }, [getFingersUp, recognizeGesture, startCamera, stopCamera]);

  return {
    gesture,
    isDetecting,
    isHandDetected,
    error,
    videoRef,
    canvasRef,
    startCamera,
    stopCamera
  };
}