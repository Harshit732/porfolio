import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiCheck,
  FiServer,
  FiGlobe,
  FiCalendar,
  FiDatabase,
  FiCheckSquare,
} from "react-icons/fi";
import RevealOnScroll from "./RevealOnScroll";
import { projects } from "@/data/projects";
import styles from "./ProjectCaseStudy.module.css";

const CATEGORY_META = {
  "Full-Stack Web": { gradient: "linear-gradient(135deg,#7c5cff,#38bdf8)", icon: FiServer },
  Web: { gradient: "linear-gradient(135deg,#f472b6,#7c5cff)", icon: FiGlobe },
  "Interactive UI": { gradient: "linear-gradient(135deg,#38bdf8,#7c5cff)", icon: FiCalendar },
  "Data & Automation": { gradient: "linear-gradient(135deg,#34d399,#38bdf8)", icon: FiDatabase },
  "Testing & Automation": { gradient: "linear-gradient(135deg,#fb923c,#7c5cff)", icon: FiCheckSquare },
};

export default function ProjectCaseStudy({ project }) {
  const meta = CATEGORY_META[project.category] || CATEGORY_META.Web;
  const Icon = meta.icon;
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <article>
      <div className={styles.banner} style={{ background: meta.gradient }}>
        <div className={styles.bannerOverlay} />
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Icon className={styles.bannerIcon} />
        </motion.div>
      </div>

      <div className="container">
        <RevealOnScroll className={styles.head}>
          <Link href="/#projects" className={styles.back} data-cursor-hover>
            <FiArrowLeft /> All projects
          </Link>

          <span className="eyebrow">{project.category}</span>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.tagline}>{project.tagline}</p>

          <div className={styles.ctaRow}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                data-cursor-hover
              >
                Visit Live Site <FiExternalLink />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              data-cursor-hover
            >
              <FiGithub /> View Source
            </a>
            {project.secondaryGithubUrl && (
              <a
                href={project.secondaryGithubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                data-cursor-hover
              >
                <FiGithub /> {project.secondaryLabel}
              </a>
            )}
          </div>
        </RevealOnScroll>

        <div className={styles.body}>
          <RevealOnScroll delay={0.1} className={styles.main}>
            <h2>Overview</h2>
            <p>{project.description}</p>

            <h2>Highlights</h2>
            <ul className={styles.highlights}>
              {project.highlights.map((h) => (
                <li key={h}>
                  <FiCheck /> <span>{h}</span>
                </li>
              ))}
            </ul>

            {project.companion && (
              <div className={`card ${styles.companion}`}>
                <p className={styles.companionLabel}>Companion project</p>
                <h3>{project.companion.label}</h3>
                <p>{project.companion.note}</p>
                <div className={styles.ctaRow}>
                  <a
                    href={project.companion.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                    data-cursor-hover
                  >
                    Live <FiExternalLink />
                  </a>
                  <a
                    href={project.companion.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                    data-cursor-hover
                  >
                    <FiGithub /> Source
                  </a>
                </div>
              </div>
            )}
          </RevealOnScroll>

          <RevealOnScroll delay={0.2} className={`card ${styles.sidebar}`}>
            <p className={styles.sidebarLabel}>Built With</p>
            <div className={styles.techList}>
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <p className={styles.sidebarLabel}>Year</p>
            <p className={styles.year}>{project.year}</p>
          </RevealOnScroll>
        </div>

        <RevealOnScroll className={styles.nextUp}>
          <Link href={`/projects/${next.slug}`} className={styles.nextCard} data-cursor-hover>
            <span>Next project</span>
            <strong>
              {next.title} <FiArrowUpRight />
            </strong>
          </Link>
        </RevealOnScroll>
      </div>
    </article>
  );
}
