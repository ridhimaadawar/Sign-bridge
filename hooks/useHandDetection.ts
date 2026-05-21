'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export interface HandGesture {
  name: string;
  fingersUp: number[];
}

export function useHandDetection() {
  const [gesture, setGesture] = useState<HandGesture | null>(null);
  const [isDetecting, setIsDetecting] = useState(true);
  const [isHandDetected, setIsHandDetected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handLandmarkerRef = useRef<any>(null);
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
    // One finger = One
    if (thumb === 0 && index === 1 && middle === 0 && ring === 0 && pinky === 0) {
      return "one";
    }
    // Two fingers = Two
    if (thumb === 0 && index === 1 && middle === 1 && ring === 0 && pinky === 0) {
      return "two";
    }
    // Three fingers = Three
    if (thumb === 0 && index === 1 && middle === 1 && ring === 1 && pinky === 0) {
      return "three";
    }
    // Four fingers = Four
    if (thumb === 0 && index === 1 && middle === 1 && ring === 1 && pinky === 1) {
      return "four";
    }
    
    return "unknown";
  }, []);

  const getFingersUp = useCallback((landmarks: any[]): number[] => {
    if (!landmarks || landmarks.length < 21) return [0, 0, 0, 0, 0];
    
    return [
      landmarks[4].x < landmarks[3].x ? 1 : 0,  // Thumb
      landmarks[8].y < landmarks[6].y ? 1 : 0,   // Index
      landmarks[12].y < landmarks[10].y ? 1 : 0, // Middle
      landmarks[16].y < landmarks[14].y ? 1 : 0, // Ring
      landmarks[20].y < landmarks[18].y ? 1 : 0  // Pinky
    ];
  }, []);

  const drawLandmarks = useCallback((landmarks: any[], videoWidth: number, videoHeight: number) => {
    if (!canvasRef.current) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    
    canvasRef.current.width = videoWidth;
    canvasRef.current.height = videoHeight;
    ctx.clearRect(0, 0, videoWidth, videoHeight);
    
    const connections = [
      [0,1], [1,2], [2,3], [3,4], [0,5], [5,6], [6,7], [7,8],
      [0,9], [9,10], [10,11], [11,12], [0,13], [13,14], [14,15], [15,16],
      [0,17], [17,18], [18,19], [19,20], [5,9], [9,13], [13,17]
    ];
    
    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 3;
    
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
      ctx.arc(point.x * videoWidth, point.y * videoHeight, 5, 0, 2 * Math.PI);
      ctx.fill();
    });
  }, []);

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
    } catch (err) {
      setError("Camera access denied. Please allow camera permissions.");
      return false;
    }
  }, []);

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
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    
    const init = async () => {
      try {
        const cameraStarted = await startCamera();
        if (!cameraStarted || !mounted) return;
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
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
        setIsDetecting(false);
        
        const detect = () => {
          if (!mounted) return;
          
          if (videoRef.current && handLandmarkerRef.current && videoRef.current.videoWidth > 0) {
            const startTime = performance.now();
            const results = handLandmarkerRef.current.detectForVideo(videoRef.current, startTime);
            
            if (results.landmarks && results.landmarks.length > 0) {
              setIsHandDetected(true);
              const landmarks = results.landmarks[0];
              const fingersUp = getFingersUp(landmarks);
              const gestureName = recognizeGesture(fingersUp);
              
              setGesture({
                name: gestureName,
                fingersUp: fingersUp
              });
              
              drawLandmarks(landmarks, videoRef.current.videoWidth, videoRef.current.videoHeight);
            } else {
              setIsHandDetected(false);
              setGesture(null);
              
              if (canvasRef.current) {
                const ctx = canvasRef.current.getContext('2d');
                if (ctx) {
                  ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
                }
              }
            }
          }
          
          animationRef.current = requestAnimationFrame(detect);
        };
        
        detect();
      } catch (err) {
        console.error("Init error:", err);
        setError("Failed to load hand detection. Please refresh.");
        setIsDetecting(false);
      }
    };
    
    init();
    
    return () => {
      mounted = false;
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      stopCamera();
    };
  }, [startCamera, stopCamera, getFingersUp, recognizeGesture, drawLandmarks]);

  return {
    gesture,
    isDetecting,
    isHandDetected,
    error,
    videoRef,
    canvasRef
  };
}