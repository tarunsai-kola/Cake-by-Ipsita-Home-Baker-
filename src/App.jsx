import React, { useState, useEffect } from 'react';
import { cakesData, getFrameUrl } from './config/cakes';
import LoadingScreen from './components/LoadingScreen';
import SequenceRenderer from './components/SequenceRenderer';
import Hero from './components/Hero';
import AboutSection from './components/sections/AboutSection';
import IngredientsSection from './components/sections/IngredientsSection';
import NutritionSection from './components/sections/NutritionSection';
import ReviewsSection, { FAQSection } from './components/sections/ReviewsSection';
import { FinalCTASection, Footer } from './components/sections/FooterSection';

function App() {
  const [activeVariantIndex, setActiveVariantIndex] = useState(0);
  const [isAppLoaded, setIsAppLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [frames, setFrames] = useState([]);
  const [isChangingVariant, setIsChangingVariant] = useState(false);

  const activeCake = cakesData[activeVariantIndex];

  // Preload frames for the CURRENT active variant
  useEffect(() => {
    let unmounted = false;
    const { frameCount, framesPath } = cakesData[activeVariantIndex];
    const newFrames = [];
    
    // Generate the frame URLs array
    for (let i = 0; i < frameCount; i++) {
        newFrames.push(getFrameUrl(framesPath, i));
    }
    
    setFrames(newFrames);
    setLoadingProgress(0);
    // Don't fully hide app when switching variants, just show Hero fade out
    if (!isAppLoaded) {
      setIsAppLoaded(false);
    }

    // Preloader logic
    let loadedCount = 0;
    const loadImages = () => {
      newFrames.forEach(src => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          if (unmounted) return;
          loadedCount++;
          setLoadingProgress((loadedCount / frameCount) * 100);
          if (loadedCount === frameCount) {
             setIsAppLoaded(true);
             setIsChangingVariant(false);
          }
        };
        img.onerror = () => {
          if (unmounted) return;
          loadedCount++;
          setLoadingProgress((loadedCount / frameCount) * 100);
          if (loadedCount === frameCount) {
             setIsAppLoaded(true);
             setIsChangingVariant(false);
          }
        };
      });
    };

    loadImages();
    document.documentElement.style.setProperty('--accent-color', cakesData[activeVariantIndex].themeAccentColor);

    return () => { unmounted = true; };
  }, [activeVariantIndex]);

  // Autoplay logic for the sequence
  useEffect(() => {
    if (!isAppLoaded || frames.length === 0) return;
    let animationFrameId;
    let lastTime = performance.now();
    const fps = 24; // 24 frames per second
    const interval = 1000 / fps;

    const loop = (time) => {
      const elapsed = time - lastTime;
      if (elapsed > interval) {
        setCurrentFrameIndex(prev => (prev + 1) % frames.length);
        lastTime = time - (elapsed % interval);
      }
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isAppLoaded, frames.length]);

  const handleNextVariant = () => {
    if (isChangingVariant) return;
    setIsChangingVariant(true);
    setTimeout(() => {
      setActiveVariantIndex((prev) => (prev + 1) % cakesData.length);
    }, 400); // Wait for fade out
  };

  const handlePrevVariant = () => {
    if (isChangingVariant) return;
    setIsChangingVariant(true);
    setTimeout(() => {
      setActiveVariantIndex((prev) => (prev - 1 + cakesData.length) % cakesData.length);
    }, 400);
  };

  return (
    <>
      {!isAppLoaded && <LoadingScreen progress={loadingProgress} />}
      
      <div 
        className="app-container" 
        style={{ 
          position: 'relative',
        }}
      >
        {isAppLoaded && (
          <div style={{
            position: 'relative',
            width: '100%',
            height: '100vh',
            overflow: 'hidden'
          }}>
             <SequenceRenderer 
                frames={frames} 
                currentFrameIndex={currentFrameIndex} 
             />
             
             <Hero 
               activeCake={activeCake}
               activeVariantIndex={activeVariantIndex}
               totalVariants={cakesData.length}
               onNextVariant={handleNextVariant}
               onPrevVariant={handlePrevVariant}
               isChangingVariant={isChangingVariant}
             />
          </div>
        )}
      </div>

      {/* Other Sections will go below */}
      {isAppLoaded && (
        <div style={{ position: 'relative', zIndex: 10, background: 'var(--bg-color)' }}>
          <AboutSection />
          <IngredientsSection />
          <NutritionSection />
          <ReviewsSection />
          <FAQSection />
          <FinalCTASection />
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
