import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import styles from "./Footer.module.css";

const EMAIL = "harshit.sri732@gmail.com";
const GITHUB_URL = "https://github.com/Harshit732";
const LINKEDIN_URL = "https://www.linkedin.com/in/harshit-srivastava-373317211/";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <div className={styles.brand}>
            Harshit<span className="gradient-text">.dev</span>
          </div>
          <p>Built with Next.js, MongoDB and Framer Motion.</p>
        </div>

        <div className={styles.socials}>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor-hover>
            <FiGithub />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor-hover>
            <FiLinkedin />
          </a>
          <a href={`mailto:${EMAIL}`} aria-label="Email" data-cursor-hover>
            <FiMail />
          </a>
        </div>

        <a href="#home" className={styles.toTop} aria-label="Back to top" data-cursor-hover>
          <FiArrowUp />
        </a>
      </div>
      <div className={styles.bottom}>
        © {new Date().getFullYear()} Harshit Srivastava. Built, not templated.
      </div>
    </footer>
  );
}
