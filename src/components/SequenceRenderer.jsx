import React, { useRef, useEffect, useState } from 'react';

const SequenceRenderer = ({ frames, currentFrameIndex, onLoaded }) => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loadedCount, setLoadedCount] = useState(0);

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const imgArray = [];
    
    // We only create Image objects for the frames array passed in.
    frames.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
        if (loaded === frames.length && onLoaded) {
          onLoaded();
        }
      };
      // Important to catch errors so it doesn't hang forever
      img.onerror = () => {
        console.warn(`Failed to frame: ${src}`);
        loaded++;
        setLoadedCount(loaded);
        if (loaded === frames.length && onLoaded) {
          onLoaded();
        }
      };
      imgArray.push(img);
    });
    
    setImages(imgArray);
  }, [frames]);

  // Handle drawing the current frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    
    const ctx = canvas.getContext('2d');
    const img = images[currentFrameIndex];
    
    if (img && img.complete && img.naturalWidth !== 0) {
      // Draw image covering the canvas (object-fit: cover equivalent)
      const render = () => {
        const { width: cw, height: ch } = canvas;
        const { naturalWidth: iw, naturalHeight: ih } = img;
        
        const scale = Math.max(cw / iw, ch / ih);
        const x = (cw / 2) - (iw / 2) * scale;
        const y = (ch / 2) - (ih / 2) * scale;
        
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, x, y, iw * scale, ih * scale);
      };
      
      requestAnimationFrame(render);
    }
  }, [currentFrameIndex, images]);

  // Handle Resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Force a redraw by somewhat tricking dependencies or it'll wait for next scroll
      const ctx = canvas.getContext('2d');
      const img = images[currentFrameIndex];
      if (img && img.complete) {
        requestAnimationFrame(() => {
          const { width: cw, height: ch } = canvas;
          const { naturalWidth: iw, naturalHeight: ih } = img;
          const scale = Math.max(cw / iw, ch / ih);
          const x = (cw / 2) - (iw / 2) * scale;
          const y = (ch / 2) - (ih / 2) * scale;
          ctx.clearRect(0, 0, cw, ch);
          ctx.drawImage(img, x, y, iw * scale, ih * scale);
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial setup
    
    return () => window.removeEventListener('resize', handleResize);
  }, [currentFrameIndex, images]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100vw',
        height: '100vh',
        display: 'block',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 'var(--z-canvas)',
      }}
    />
  );
};

export default SequenceRenderer;
