import React, { useRef, useState, useEffect } from 'react';

interface SoundButtonProps {
  audioSrc: string;
}

const SoundButton: React.FC<SoundButtonProps> = ({ audioSrc }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof Audio !== 'undefined') {
      audioRef.current = new Audio(audioSrc);
      
      const audio = audioRef.current;
      const handleAudioEnd = () => setIsPlaying(false);
      audio.addEventListener('ended', handleAudioEnd);

      // Cleanup on component unmount
      return () => {
        audio.removeEventListener('ended', handleAudioEnd);
      };
    }
  }, [audioSrc]);

  const toggleSound = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0; // Optional: Reset audio to start
      } else {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <button onClick={toggleSound}>
      {isPlaying ? '静音' : '播放声音'}
    </button>
  );
};

export default SoundButton;