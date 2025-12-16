import React, { useState, useEffect } from 'react';
import './Snowfall.css';

const Snowfall = () => {

    const [snowflakes, setSnowflakes] = useState([]);

    useEffect(() => {
    // Wie viele Flocken sollen es sein?
    const FLAKE_COUNT = 50;
    
    const flakesArray = Array.from({ length: FLAKE_COUNT }).map((_, index) => {
      return {
        id: index,
        // Zufällige horizontale Position (0% bis 100%)
        left: Math.random() * 100,
        // Zufällige Animationsdauer (zwischen 5s und 15s) -> unterschiedliche Geschwindigkeit
        animationDuration: Math.random() * 10 + 5,
        // Zufällige Verzögerung, damit nicht alle gleichzeitig starten
        animationDelay: Math.random() * 5,
        // Zufällige Größe (für Emoji-Schriftgröße oder div-Breite)
        size: Math.random() * 1.5 + 0.5, // 0.5rem bis 2rem
        // Zufällige Deckkraft
        opacity: Math.random() * 0.5 + 0.5
      };
    });

    setSnowflakes(flakesArray);
  }, []);

    return (
    <div className="snow-container">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            fontSize: `${flake.size}rem`,
            animation: `fall ${flake.animationDuration}s linear infinite`,
            animationDelay: `${flake.animationDelay}s`,
            opacity: flake.opacity,
          }}
        >
          ❄️
        </div>
      ))}
    </div>
  );

}

export default Snowfall