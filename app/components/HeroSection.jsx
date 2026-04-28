"use client";

import { motion } from "framer-motion";
import ParticleBackground from "./ParticleBackground";
import styles from "./HeroSection.module.css";

/* ─── Animation Variants ─────────────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const glowPulse = {
  animate: {
    textShadow: [
      "0 0 8px rgba(0,255,65,0.4)",
      "0 0 22px rgba(0,255,65,0.9)",
      "0 0 8px rgba(0,255,65,0.4)",
    ],
    transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
  },
};

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <ParticleBackground />

      {/* Terminal badge */}
      <motion.div
        className={styles.badge}
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1 }}
      >
        <span className={styles.badgeDot} />
        <span>Available for Contracts</span>
      </motion.div>

      {/* Main content */}
      <motion.div
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow label */}
        <motion.p className={styles.eyebrow} variants={fadeUp}>
          <span className={styles.caret}>&gt;_</span> Web3 Developer &amp; Community Moderator
        </motion.p>

        {/* H1 */}
        <motion.h1 className={styles.heading} variants={fadeUp}>
          <motion.span
            className={styles.headingAccent}
            variants={glowPulse}
            animate="animate"
          >
            Building
          </motion.span>{" "}
          the{" "}
          <br className={styles.break} />
          Decentralized{" "}
          <span className={styles.headingOutline}>Future.</span>
        </motion.h1>

        {/* Bio */}
        <motion.p className={styles.bio} variants={fadeUp}>
          I architect smart contracts, DeFi protocols, and DAO tooling — then
          foster the communities that bring them to life. Five years on-chain.
          Zero rug pulls.
        </motion.p>

        {/* CTA buttons */}
        <motion.div className={styles.ctas} variants={fadeUp}>
          <a
            href="https://github.com/syntaxsage-tech"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.btnPrimary}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            View GitHub
          </a>

          <a href="mailto:silencer132025@gmail.com" className={`${styles.btn} ${styles.btnSecondary}`}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Contact Me
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div className={styles.stats} variants={fadeUp}>
          {[
            { value: "40+", label: "Contracts Deployed" },
            { value: "12k+", label: "Community Members" },
            { value: "$2M+", label: "TVL Managed" },
          ].map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Decorative terminal block */}
      <motion.div
        className={styles.terminal}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <div className={styles.terminalHeader}>
          <span className={styles.terminalDot} data-color="red" />
          <span className={styles.terminalDot} data-color="yellow" />
          <span className={styles.terminalDot} data-color="green" />
          <span className={styles.terminalTitle}>~/ portfolio.sh</span>
        </div>
        <div className={styles.terminalBody}>
          <TerminalLine delay={1.0} prefix="$" text="whoami" />
          <TerminalLine delay={1.3} prefix=">" text="web3_dev &amp; community_mod" accent />
          <TerminalLine delay={1.6} prefix="$" text="skills --list" />
          <TerminalLine delay={1.9} prefix=">" text="Solidity · Rust · React · Node" accent />
          <TerminalLine delay={2.2} prefix="$" text="status" />
          <TerminalLine delay={2.5} prefix=">" text="open_to_work: true ✓" accent />
          <TerminalLine delay={2.8} prefix="$" text="_" blink />
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Terminal line sub-component ───────────────────────────────────────── */
function TerminalLine({ delay, prefix, text, accent = false, blink = false }) {
  return (
    <motion.p
      className={`${styles.terminalLine} ${accent ? styles.terminalAccent : ""}`}
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      dangerouslySetInnerHTML={{
        __html: `<span class="${styles.terminalPrefix}">${prefix}</span> <span${blink ? ` class="${styles.terminalCursor}"` : ""}>${text}</span>`,
      }}
    />
  );
}
