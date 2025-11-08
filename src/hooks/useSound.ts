import { useCallback, useRef, useEffect } from 'react';

/**
 * Custom hook for playing sound effects
 * Uses HTML5 Audio API - no external packages needed
 * 
 * @param soundPath - Path to the sound file (e.g., '/sounds/click.mp3')
 * @param volume - Volume level between 0 and 1 (default: 0.5)
 * @returns Function to play the sound
 */
export function useSound(soundPath: string, volume: number = 0.5) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Preload the audio file when the hook is initialized
  useEffect(() => {
    const audio = new Audio(soundPath);
    audio.volume = volume;
    audio.preload = 'auto';
    
    // Handle potential loading errors gracefully
    audio.addEventListener('error', (e) => {
      console.warn(`Failed to load sound: ${soundPath}`, e);
    });

    audioRef.current = audio;

    return () => {
      // Cleanup: stop any playing audio and remove reference
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [soundPath, volume]);

  const play = useCallback(() => {
    if (!audioRef.current) return;

    // Reset to beginning and play
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch((error) => {
      // Handle autoplay restrictions gracefully
      // Some browsers require user interaction before playing audio
      console.warn('Could not play sound:', error);
    });
  }, []);

  return play;
}

