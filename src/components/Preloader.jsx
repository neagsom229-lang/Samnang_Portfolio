import { useEffect, useState } from 'react';

const HOLD_MS = 350;
const FADE_MS = 600;

export default function Preloader() {
  const [phase, setPhase] = useState('visible'); // visible -> hiding -> gone

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('hiding'), HOLD_MS);
    const removeTimer = setTimeout(() => setPhase('gone'), HOLD_MS + FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (phase === 'gone') return null;
  return <div id="preloader" className={phase === 'hiding' ? 'is-hiding' : ''} aria-hidden="true"></div>;
}
