import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const SnowConfetti = () => {
  const frameId = useRef(null);

  useEffect(() => {
    // Die Dauer der Animation (hier: unendlich, bis Component unmountet)
    const duration = 15 * 1000; 
    const animationEnd = Date.now() + duration;
    let skew = 1;

    const randomInRange = (min, max) => {
      return Math.random() * (max - min) + min;
    }

    const frame = () => {
      const timeLeft = animationEnd - Date.now();
      
      // Hier könnte man abbrechen, wenn man will. 
      // Für unendlichen Schnee einfach das "timeLeft" ignorieren oder Loop neu starten.
      
      const ticks = Math.max(200, 500 * (timeLeft / duration));
      
      // Das "Confetti" wird hier als Schnee konfiguriert
      confetti({
        particleCount: 1,
        startVelocity: 0,
        ticks: ticks,
        origin: {
          x: Math.random(),
          // Startet etwas oberhalb des Screens, damit es reinrieselt
          y: (Math.random() * 0.1) - 0.2 
        },
        colors: ['#ffffff'], // Nur Weiß
        shapes: ['circle'],   // Runde Flocken
        gravity: randomInRange(0.4, 0.6), // Wenig Schwerkraft = langsames Fallen
        scalar: randomInRange(0.4, 1),    // Verschiedene Größen
        drift: randomInRange(-0.4, 0.4),  // Seitliches Wehen
        disableForReducedMotion: true
      });

      // Rekursiver Aufruf für den nächsten Frame
      // Wir bremsen es etwas, damit nicht zu viel Schnee auf einmal kommt
      // Wenn man frame() direkt in requestAnimationFrame ruft, wird es ein Blizzard.
      // Daher lieber ein Timeout oder seltener aufrufen für leichten Schnee.
    };

    // Kleiner Hack für kontinuierlichen Fluss: Interval statt requestAnimationFrame
    // ist oft einfacher für "konstantes Rieseln" als komplexe Frame-Berechnung.
    const intervalId = setInterval(frame, 50); // Alle 50ms eine neue Flocke

    return () => {
      clearInterval(intervalId);
      confetti.reset(); // Aufräumen beim Verlassen
    };
  }, []);

  return null; // Diese Component rendert nichts im DOM, sie malt auf den Canvas overlay
};

export default SnowConfetti;