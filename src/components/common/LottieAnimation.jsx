import { useEffect, useRef, useState } from 'react';
import lottie from 'lottie-web';

/**
 * LottieAnimation - Komponen pemutar animasi Lottie ringan & ramah sensori.
 * Mendukung animationData (object) atau animationPath (URL ke .json).
 */
export default function LottieAnimation({
  animationData,
  animationPath,
  loop = true,
  autoplay = true,
  speed = 1,
  className = 'w-56 h-56 sm:w-64 sm:h-64',
  fallback = null,
  showControls = false,
}) {
  const containerRef = useRef(null);
  const animInstance = useRef(null);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!containerRef.current || (!animationData && !animationPath)) return;

    if (animInstance.current) {
      try { animInstance.current.destroy(); } catch (_) {}
      animInstance.current = null;
    }

    setIsLoaded(false);
    setHasError(false);
    containerRef.current.innerHTML = '';

    const player = (typeof window !== 'undefined' && window.lottie) ? window.lottie : lottie;

    try {
      const config = {
        container: containerRef.current,
        renderer: 'svg',
        loop,
        autoplay,
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid meet',
          clearCanvas: true,
          progressiveLoad: false,
          hideOnTransparent: false,
        },
      };

      if (animationData) {
        config.animationData = JSON.parse(JSON.stringify(animationData));
      } else if (animationPath) {
        config.path = animationPath;
      }

      const anim = player.loadAnimation(config);
      animInstance.current = anim;

      if (speed !== 1 && typeof anim.setSpeed === 'function') {
        anim.setSpeed(speed);
      }

      anim.addEventListener('DOMLoaded', () => {
        setIsLoaded(true);
        setIsPlaying(autoplay);
      });

      anim.addEventListener('error', (e) => {
        console.warn('[LottieAnimation] Error:', e);
        setHasError(true);
      });

    } catch (err) {
      console.warn('[LottieAnimation] Failed:', err);
      setHasError(true);
    }

    return () => {
      if (animInstance.current) {
        try { animInstance.current.destroy(); } catch (_) {}
        animInstance.current = null;
      }
    };
  }, [animationData, animationPath, loop, autoplay, speed]);

  const togglePlay = () => {
    if (!animInstance.current) return;
    if (isPlaying) {
      animInstance.current.pause();
      setIsPlaying(false);
    } else {
      animInstance.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      <div
        ref={containerRef}
        className="w-full h-full flex items-center justify-center pointer-events-none select-none [&>svg]:w-full [&>svg]:h-full [&>svg]:max-h-full [&>svg]:block"
        style={{ minWidth: '160px', minHeight: '160px' }}
        aria-label="Animasi interaktif"
      />

      {(!isLoaded || hasError) && fallback && (
        <div className="absolute inset-0 flex items-center justify-center">
          {fallback}
        </div>
      )}

      {showControls && isLoaded && !hasError && (
        <button
          onClick={togglePlay}
          type="button"
          data-no-global-audio="true"
          className="mt-2 text-xs font-bold px-4 py-1 bg-white/90 hover:bg-white text-gray-700 rounded-full border border-gray-300 shadow-sm transition-all select-none"
          aria-label={isPlaying ? 'Jeda gerakan animasi' : 'Putar gerakan animasi'}
        >
          {isPlaying ? '⏸ Jeda Gerakan' : '▶ Putar Gerakan'}
        </button>
      )}
    </div>
  );
}
