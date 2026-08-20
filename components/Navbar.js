import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { FiGithub, FiLinkedin, FiMenu, FiX } from "react-icons/fi";
import styles from "./Navbar.module.css";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const GITHUB_URL = "https://github.com/Harshit732";
const LINKEDIN_URL = "https://www.linkedin.com/in/harshit-srivastava-373317211/";

export default function Navbar() {
  const router = useRouter();
  const isHome = router.pathname === "/";
  const anchor = (id) => (isHome ? `#${id}` : `/#${id}`);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <>
      <motion.div className={styles.progress} style={{ scaleX: scrollYProgress }} />
      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          <a href={isHome ? "#home" : "/"} className={styles.logo}>
            <span className={styles.logoMark}>HS</span>
            Harshit<span className="gradient-text">.dev</span>
          </a>

          <nav className={styles.links}>
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={anchor(link.id)}
                className={isHome && active === link.id ? styles.activeLink : ""}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor-hover>
              <FiGithub />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor-hover>
              <FiLinkedin />
            </a>
            <a href={anchor("contact")} className="btn btn-primary" data-cursor-hover>
              Hire Me
            </a>
          </div>

          <button
            className={styles.burger}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className={styles.mobileMenu}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {LINKS.map((link) => (
                <a key={link.id} href={anchor(link.id)} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
              <div className={styles.mobileSocials}>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <FiGithub />
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FiLinkedin />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
