import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiServer,
  FiGlobe,
  FiCalendar,
  FiDatabase,
  FiCheckSquare,
} from "react-icons/fi";
import styles from "./ProjectCard.module.css";

const CATEGORY_META = {
  "Full-Stack Web": { gradient: "linear-gradient(135deg,#7c5cff,#38bdf8)", icon: FiServer },
  Web: { gradient: "linear-gradient(135deg,#f472b6,#7c5cff)", icon: FiGlobe },
  "Interactive UI": { gradient: "linear-gradient(135deg,#38bdf8,#7c5cff)", icon: FiCalendar },
  "Data & Automation": { gradient: "linear-gradient(135deg,#34d399,#38bdf8)", icon: FiDatabase },
  "Testing & Automation": { gradient: "linear-gradient(135deg,#fb923c,#7c5cff)", icon: FiCheckSquare },
};

export default function ProjectCard({ project, index }) {
  const meta = CATEGORY_META[project.category] || CATEGORY_META.Web;
  const Icon = meta.icon;

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sry = useSpring(ry, { stiffness: 220, damping: 22 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 10);
    rx.set(py * -10);
  }

  function handleMouseLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      className={`card ${styles.card}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.thumb} style={{ background: meta.gradient }}>
        <Icon className={styles.thumbIcon} aria-hidden="true" />
        <span className={styles.thumbIndex}>{String(index + 1).padStart(2, "0")}</span>
        <span className={styles.thumbCategory}>{project.category}</span>
      </div>

      <div className={styles.body}>
        <h3>{project.title}</h3>
        <p>{project.tagline}</p>

        <div className={styles.tags}>
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <div className={styles.links}>
          <Link href={`/projects/${project.slug}`} className={styles.caseLink} data-cursor-hover>
            Case Study <FiArrowUpRight />
          </Link>
          <div className={styles.iconLinks}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live site`}
                data-cursor-hover
              >
                <FiExternalLink />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repo`}
              data-cursor-hover
            >
              <FiGithub />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
