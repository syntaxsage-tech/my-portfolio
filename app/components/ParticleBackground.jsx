"use client";

import styles from "./ParticleBackground.module.css";

const PARTICLE_COUNT = 60;

// Generate deterministic particle props to avoid hydration mismatch
function generateParticles(count) {
  return Array.from({ length: count }, (_, i) => {
    const seed = i + 1;
    return {
      id: i,
      left: `${(seed * 37 + 13) % 100}%`,
      top: `${(seed * 53 + 7) % 100}%`,
      size: `${((seed * 17) % 3) + 1}px`,
      delay: `${(seed * 0.3) % 6}s`,
      duration: `${((seed * 1.7) % 4) + 4}s`,
      opacity: `${(((seed * 29) % 60) + 20) / 100}`,
    };
  });
}

const particles = generateParticles(PARTICLE_COUNT);

export default function ParticleBackground() {
  return (
    <div className={styles.particleContainer} aria-hidden="true">
      {/* Scanline overlay */}
      <div className={styles.scanlines} />

      {/* Grid lines */}
      <div className={styles.grid} />

      {/* Floating particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className={styles.particle}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
          }}
        />
      ))}

      {/* Ambient glow orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
    </div>
  );
}
