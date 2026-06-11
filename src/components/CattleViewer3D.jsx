import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, RefreshCw } from 'lucide-react';
import CattleHotspots from './CattleHotspots';

export default function CattleViewer3D({ activeCattle, activeHotspot, setActiveHotspot }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  
  const frameCount = 150;
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentFrame, setCurrentFrame] = useState(37); // Start at middle frame
  const [isAutoScanning, setIsAutoScanning] = useState(true);
  
  const frameDirection = useRef(1); // 1 = forward, -1 = backward
  const currentFrameRef = useRef(37);
  const isAutoScanningRef = useRef(true);
  const imagesRef = useRef([]);

  // Load frames
  useEffect(() => {
    const loadedImages = [];
    let loadedCount = 0;

    const preload = () => {
      for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        const frameNum = String(i + 1).padStart(5, '0');
        img.src = `/frames/${frameNum}.png`;
        img.onload = () => {
          loadedCount++;
          loadedImages[i] = img;
          if (loadedCount === frameCount) {
            setImages(loadedImages);
            imagesRef.current = loadedImages;
            setIsLoading(false);
          }
        };
        img.onerror = () => {
          loadedCount++;
          if (loadedCount === frameCount) {
            setImages(loadedImages);
            imagesRef.current = loadedImages;
            setIsLoading(false);
          }
        };
      }
    };
    preload();
  }, []);

  // Sync auto-scan state
  useEffect(() => {
    isAutoScanningRef.current = isAutoScanning;
  }, [isAutoScanning]);

  // Auto-scan animation loop (180 degree rotation sweep: frames 37 to 112)
  useEffect(() => {
    if (isLoading || images.length === 0) return;

    let animId;
    let lastTime = 0;
    const fps = 20; // slow calm rotation
    const interval = 1000 / fps;

    const animateSweep = (time) => {
      if (!lastTime) lastTime = time;
      const elapsed = time - lastTime;

      if (elapsed > interval) {
        lastTime = time - (elapsed % interval);

        if (isAutoScanningRef.current) {
          let nextFrame = currentFrameRef.current + frameDirection.current;
          
          // Limit rotation to 180 degrees (approx half the frames, e.g. 37 to 112)
          if (nextFrame >= 112) {
            frameDirection.current = -1;
            nextFrame = 112;
          } else if (nextFrame <= 37) {
            frameDirection.current = 1;
            nextFrame = 37;
          }

          currentFrameRef.current = nextFrame;
          setCurrentFrame(nextFrame);
          drawFrame(nextFrame);
        }
      }
      animId = requestAnimationFrame(animateSweep);
    };

    const drawFrame = (frameIdx) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const img = imagesRef.current[frameIdx];

      if (img && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Fit frame nicely inside canvas
        const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 0.95;
        const x = (canvas.width - img.width * scale) / 2;
        const y = (canvas.height - img.height * scale) / 2 - 20; // elevate slightly
        
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    // Draw first load
    drawFrame(currentFrameRef.current);
    animId = requestAnimationFrame(animateSweep);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isLoading, images]);

  // Handle Drag to Rotate
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startFrame = useRef(37);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    setIsAutoScanning(false);
    startX.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    startFrame.current = currentFrameRef.current;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current || images.length === 0) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const deltaX = clientX - startX.current;
    
    // Drag ratio mapping
    const frameDelta = Math.floor(deltaX / 5);
    // Clamp inside 180 degrees sweep (frames 37 to 112)
    let newFrame = startFrame.current - frameDelta;
    if (newFrame < 37) newFrame = 37;
    if (newFrame > 112) newFrame = 112;

    currentFrameRef.current = newFrame;
    setCurrentFrame(newFrame);

    const canvas = canvasRef.current;
    if (canvas && images[newFrame]) {
      const ctx = canvas.getContext('2d');
      const img = images[newFrame];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 0.95;
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2 - 20;
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Keep cow renders natural and realistic (no neon cyberpunk filters)
  const getGlowFilterClass = () => {
    return 'brightness-[1.02] contrast-[1.02]';
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-square md:aspect-[4/3.8] bg-hex-grid rounded-3xl overflow-hidden border border-stone-200 bg-white flex items-center justify-center cursor-grab active:cursor-grabbing select-none shadow-sm"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
    >
      {/* 3D Holographic Stage grid lines */}
      <div className="absolute inset-0 bg-hex-grid opacity-5 pointer-events-none"></div>

      {/* Stage details */}
      <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[70%] aspect-[3/1] pointer-events-none">
        <div className="absolute inset-0 rounded-full border border-stone-200"></div>
        <div className="absolute inset-4 rounded-full border border-dashed border-stone-300"></div>
      </div>

      {isLoading ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 z-10 bg-white/85">
          <RefreshCw size={24} className="animate-spin text-emerald-800 mb-3" />
          <span className="font-mono text-xs text-emerald-800 font-semibold">PRELOADING TWIN ENGINE...</span>
        </div>
      ) : null}

      {/* Rotating Canvas cow */}
      <canvas
        ref={canvasRef}
        width={600}
        height={500}
        className={`w-full max-w-[500px] h-auto object-contain transition-all duration-700 ${getGlowFilterClass()} ${isLoading ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* Interactive Hotspot points overlaid on top of canvas */}
      {!isLoading && (
        <CattleHotspots 
          activeCattle={activeCattle} 
          activeHotspot={activeHotspot} 
          setActiveHotspot={setActiveHotspot} 
        />
      )}

      {/* Bottom control hints */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-auto z-20">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-500 font-semibold">
          <span>SCAN_ANGLE: {Math.round(((currentFrame - 37) / 75) * 180)}&deg;</span>
          <span>// SWEEP: 180&deg;</span>
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsAutoScanning(!isAutoScanning);
          }}
          className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider border flex items-center gap-1.5 transition-all ${
            isAutoScanning 
              ? 'bg-emerald-800/10 border-emerald-800/30 text-emerald-800 font-bold' 
              : 'bg-stone-50 border-stone-200 text-slate-600 hover:text-slate-900'
          }`}
        >
          <Activity size={10} className={isAutoScanning ? 'animate-pulse' : ''} />
          <span>{isAutoScanning ? 'Auto Sweep' : 'Manual Lock'}</span>
        </button>
      </div>

      {/* Visual breed photo float card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCattle.id}
          initial={{ opacity: 0, x: -20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 20, scale: 0.95 }}
          className="absolute top-4 left-4 z-20 p-2.5 rounded-2xl bg-white border border-stone-200 shadow-sm flex items-center gap-2.5 max-w-[170px]"
        >
          <img 
            src={activeCattle.image} 
            alt={activeCattle.name} 
            className="w-12 h-12 rounded-xl object-cover border border-stone-200 shrink-0" 
          />
          <div className="text-left leading-tight overflow-hidden">
            <div className="text-xs font-display font-semibold text-slate-900 truncate">{activeCattle.name}</div>
            <div className="text-[10px] font-mono text-emerald-800 font-semibold truncate">{activeCattle.breed} Profile</div>
            <div className="text-[8px] font-mono text-slate-400">VERIFIED BIOLOGICAL</div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
