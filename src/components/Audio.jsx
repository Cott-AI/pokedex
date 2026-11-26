import { useState, useEffect } from 'react';

const useAudio = (url, initialVolume = 1.0) => {
  const [audio, setAudio] = useState(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (url) {
      const audioObj = new Audio(url);
      audioObj.volume = initialVolume;
      setAudio(audioObj);
      setPlaying(false);
    }
  }, [url, initialVolume]);

  const toggle = () => {
    if (!audio) return;
    setPlaying(!playing);
  };

  useEffect(() => {
    if (!audio) return;
    playing ? audio.play() : audio.pause();
  }, [playing, audio]);

  useEffect(() => {
    if (!audio) return;
    const handleEnded = () => setPlaying(false);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audio]);

  return [playing, toggle, audio];
};

export default useAudio;
