import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import TechMarquee from "./TechMarquee";
import AnimatedCounter from "./AnimatedCounter";
import styles from "./Hero.module.css";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const CODE_LINES = [
  { text: "const dev = {", indent: 0 },
  { text: 'name: "Harshit Srivastava",', indent: 1 },
  { text: 'role: "Full-Stack Developer",', indent: 1 },
  { text: 'stack: ["React", "Next.js", "MongoDB"],', indent: 1 },
  { text: 'alsoDoes: ["Python", "SQL", "Power BI"],', indent: 1 },
  { text: "available: true,", indent: 1 },
  { text: "};", indent: 0 },
];

export default function Hero() {
  const [repoCount, setRepoCount] = useState(28);

  useEffect(() => {
    let cancelled = false;
    fetch("https://api.github.com/users/Harshit732")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && data.public_repos) setRepoCount(data.public_repos);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <motion.div variants={container} initial="hidden" animate="show" className={styles.copy}>
          <motion.span variants={item} className="eyebrow">
            <span className={styles.dot} />
            Available for opportunities
          </motion.span>

          <motion.h1 variants={item} className={styles.heading}>
            Hi, I&apos;m <span className="gradient-text">Harshit Srivastava</span>
          </motion.h1>

          <motion.p variants={item} className={styles.tagline}>
            I build things for the web — and the data behind it.
          </motion.p>

          <motion.p variants={item} className={styles.desc}>
            Electronics &amp; Communication engineer turned full-stack developer.
            I ship full-stack apps with React, Next.js and MongoDB, and automate
            data workflows with Python and SQL —{" "}
            <strong className={styles.inlineStat}>
              <AnimatedCounter value={repoCount} />
            </strong>{" "}
            public repos and counting.
          </motion.p>

          <motion.div variants={item} className={styles.ctaRow}>
            <a href="#projects" className="btn btn-primary" data-cursor-hover>
              View My Work <FiArrowUpRight />
            </a>
            <a
              href="https://github.com/Harshit732"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              data-cursor-hover
            >
              <FiGithub /> GitHub
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.blob} aria-hidden="true" />

          <motion.div
            className={styles.codeCard}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className={styles.codeHeader}>
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
              <span className={styles.codeTitle}>profile.js</span>
            </div>
            <div className={styles.codeBody}>
              {CODE_LINES.map((line, i) => (
                <div key={i} style={{ paddingLeft: `${line.indent * 1.1}rem` }}>
                  <span className={styles.lineNum}>{i + 1}</span>
                  {line.text}
                </div>
              ))}
              <span className={styles.caret} />
            </div>
          </motion.div>

          <motion.div
            className={styles.floatBadge}
            style={{ top: "4%", left: "-6%" }}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <strong>
              <AnimatedCounter value={repoCount} />
            </strong>
            <span>Public Repos</span>
          </motion.div>

          <motion.div
            className={styles.floatBadge}
            style={{ bottom: "10%", right: "-6%" }}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <strong>7</strong>
            <span>Live Projects</span>
          </motion.div>
        </motion.div>
      </div>

      <div className={styles.marqueeWrap}>
        <p className={styles.marqueeLabel}>Technologies I work with</p>
        <TechMarquee />
      </div>
    </section>
  );
}
