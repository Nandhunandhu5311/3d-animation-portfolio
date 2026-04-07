"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 192; // 0 to 191

function getFramePath(index: number) {
  // sequence/frame_000_delay-0.041s.jpg
  return `/sequence/frame_${index.toString().padStart(3, '0')}_delay-0.041s.jpg`;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // To avoid re-rendering and keep images in memory
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadedPercent, setLoadedPercent] = useState(0);

  // Scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate current frame based on scroll progress
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const handleLoad = () => {
      loadedCount++;
      setLoadedPercent(Math.round((loadedCount / FRAME_COUNT) * 100));
      if (loadedCount === FRAME_COUNT) {
        setLoaded(true);
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = handleLoad;
      img.onerror = handleLoad;
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  // Draw frame on canvas based on scroll progress
  useEffect(() => {
    if (!loaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: false }); // Optimize for no alpha
    if (!context) return;

    const render = () => {
      // Get the continuous value and round it to get the current frame
      const currentFrame = Math.round(frameIndex.get());
      const img = imagesRef.current[currentFrame];

      if (img && img.complete && img.naturalWidth > 0) {
        // Handle object-fit: cover logic for canvas
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX = 0, offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawHeight = canvas.height;
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
        }

        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    // Listen to changes in the frame index derived from framer motion
    const unsubscribe = frameIndex.on("change", () => {
      requestAnimationFrame(render);
    });

    // Resize canvas on window resize
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      // Update canvas CSS to match the actual size
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      render();
    };

    // Initial setup
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [loaded, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#121212] z-50 text-white transition-opacity duration-500">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm px-6">
              {/* Progress Container */}
              <div className="relative w-full h-[1px] bg-white/20 overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-white transition-all duration-300 ease-out"
                  style={{ width: `${loadedPercent}%` }}
                />
              </div>
              <div className="flex justify-between w-full text-xs font-mono tracking-wider opacity-60 flex-row">
                <span>LOADING ASSETS</span>
                <span>{loadedPercent}%</span>
              </div>
            </div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover"
        />
        
        {/* Magic Overlay - Dark gradient mask for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
      </div>
      
      {/* Pass exact scroll state to Overlay */}
      <Overlay scrollYProgress={scrollYProgress} />
    </div>
  );
}
