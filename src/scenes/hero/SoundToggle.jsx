import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '../../audio/SonaraAudioEngine';
import './SoundToggle.css';

export default function SoundToggle() {
  const [isSoundOn, setIsSoundOn] = useState(false);

  const handleToggle = () => {
    const newState = audioEngine.toggle();
    setIsSoundOn(newState);
  };

  useEffect(() => {
    // Keep internal state synchronized
    const checkState = () => setIsSoundOn(audioEngine.isEnabled);
    window.addEventListener('blur', () => audioEngine.stopAll());
    return () => window.removeEventListener('blur', checkState);
  }, []);

  return (
    <button
      className={`sound-toggle-btn ${isSoundOn ? 'sound-active' : ''}`}
      onClick={handleToggle}
      aria-label={isSoundOn ? 'Mute Sound' : 'Enable 3D Audio Experience'}
      title={isSoundOn ? 'Mute Sound' : 'Enable 3D Audio Experience'}
      id="sonara-sound-toggle"
    >
      <div className="sound-toggle-icon">
        {isSoundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
      </div>
      <span className="sound-toggle-label">
        {isSoundOn ? 'AUDIO // ACTIVE' : 'AUDIO // OFF'}
      </span>
      {isSoundOn && (
        <span className="sound-toggle-waveform" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      )}
    </button>
  );
}
