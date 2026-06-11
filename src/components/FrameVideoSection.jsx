import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, RotateCw, MonitorPlay } from 'lucide-react';

export default function FrameVideoSection() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  
  const frameCount = 150;
  const [images, setImages] = useState([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Refs to avoid stale closures in requestAnimationFrame loop
  const currentFrameRef = useRef(0);
  const isPlayingRef = useRef(true);
  const imagesRef = useRef([]);

  // Generate frame paths
  const framePaths = Array.from({ length: frameCount }, (_, i) => {
    const frameNum = String(i + 1).padStart(5, '0');
    return `/frames/${frameNum}.png`;
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = [];

    const loadImages = async () => {
      const promises = framePaths.map((path, idx) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.src = path;
          img.onload = () => {
            loadedCount++;
            setLoadingProgress(Math.round((loadedCount / frameCount) * 100));
            loadedImages[idx] = img;
            resolve();
          };
          img.onerror = () => {
            // fallback if frame fails to load
            console.warn(`Failed to load frame: ${path}`);
            loadedCount++;
            resolve();
          };
        });
      });

      await Promise.all(promises);
      
      // Filter out empty indices
      const validImages = loadedImages.filter(img => img !== undefined);
      setImages(validImages);
      imagesRef.current = validImages;
      setIsLoading(false);
    };

    loadImages();
  }, []);

  // Frame update logic
  useEffect(() => {
    isPlayingRef.current = isPlaying && !isHovered;
  }, [isPlaying, isHovered]);

  // RequestAnimationFrame game loop
  useEffect(() => {
    if (isLoading || images.length === 0) return;

    let lastTime = 0;
    const fps = 25; // Render at 25 fps
    const interval = 1000 / fps;
    let animId;

    const render = (time) => {
      if (!lastTime) lastTime = time;
      const elapsed = time - lastTime;

      if (elapsed > interval) {
        lastTime = time - (elapsed % interval);
        
        if (isPlayingRef.current) {
          let nextFrame = currentFrameRef.current + 1;
          if (nextFrame >= imagesRef.current.length) {
            nextFrame = 0;
          }
          currentFrameRef.current = nextFrame;
          setCurrentFrame(nextFrame);
          drawFrame(nextFrame);
        }
      }
      animId = requestAnimationFrame(render);
    };

    const drawFrame = (frameIndex) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const img = imagesRef.current[frameIndex];

      if (img && ctx) {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw image centered and covering the canvas (aspect-ratio fit)
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width - img.width * scale) / 2;
        const y = (canvas.height - img.height * scale) / 2;
        
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    // Draw first frame
    drawFrame(currentFrameRef.current);
    
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isLoading, images]);

  // Handle manual dragging to scrub through the rotation sequence
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startFrame = useRef(0);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    startFrame.current = currentFrameRef.current;
    setIsPlaying(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const deltaX = clientX - startX.current;
    
    // 5 pixels drag = 1 frame change
    const frameDelta = Math.floor(deltaX / 4);
    let newFrame = (startFrame.current - frameDelta) % images.length;
    if (newFrame < 0) {
      newFrame += images.length;
    }
    
    currentFrameRef.current = newFrame;
    setCurrentFrame(newFrame);
    
    // Redraw immediately
    const canvas = canvasRef.current;
    if (canvas && images[newFrame]) {
      const ctx = canvas.getContext('2d');
      const img = images[newFrame];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full bg-navy-dark flex flex-col items-center justify-center cursor-grab active:cursor-grabbing group select-none overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        isDragging.current = false;
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
    >
      {isLoading ? (
        // Loading State
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy-dark/95 text-white p-6 z-30">
          <div className="relative w-20 h-20 mb-4 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-emerald/20 animate-pulse"></div>
            <div className="absolute inset-2 rounded-full border-2 border-t-emerald border-r-teal animate-spin" style={{ animationDuration: '1s' }}></div>
            <span className="font-mono text-emerald font-bold text-xs">{loadingProgress}%</span>
          </div>
          <p className="font-display font-semibold text-sm tracking-wider uppercase text-emerald/80 animate-pulse">
            Preloading 3D Cattle Twin Model
          </p>
          <p className="text-xs text-navy/40 font-mono mt-1">
            GPU Frame Buffering Active
          </p>
        </div>
      ) : null}

      {/* Frame canvas */}
      <canvas 
        ref={canvasRef} 
        width={480} 
        height={640} 
        className="w-full h-full object-cover transition-opacity duration-500 opacity-90 group-hover:opacity-100"
      />

      {/* Clean 3D Product Stage - no HUD overlays */}
    </div>
  );
}
