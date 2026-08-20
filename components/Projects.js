import { FiGithub, FiExternalLink, FiArrowRight } from "react-icons/fi";
import RevealOnScroll from "./RevealOnScroll";
import ProjectCard from "./ProjectCard";
import { projects, moreProjects } from "@/data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <RevealOnScroll>
          <span className="eyebrow">Featured Projects</span>
          <h2 className="section-heading">Picked from 28 repos, not all of them</h2>
          <p className="section-sub">
            The ones that are live, working, and each show a different skill —
            full-stack auth, interactive UI state, data automation, and test
            engineering.
          </p>
        </RevealOnScroll>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <RevealOnScroll key={project.slug} delay={(i % 3) * 0.1} className={styles.cell}>
              <ProjectCard project={project} index={i} />
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className={styles.more}>
          <h3>More on GitHub</h3>
          <div className={styles.moreGrid}>
            {moreProjects.map((p) => (
              <div key={p.title} className={`card ${styles.moreCard}`}>
                <div>
                  <strong>{p.title}</strong>
                  <span>{p.tech}</span>
                </div>
                <div className={styles.moreLinks}>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.title} live site`}
                      data-cursor-hover
                    >
                      <FiExternalLink />
                    </a>
                  )}
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.title} GitHub repo`}
                    data-cursor-hover
                  >
                    <FiGithub />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <a
            href="https://github.com/Harshit732?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className={styles.viewAll}
            data-cursor-hover
          >
            View all repositories <FiArrowRight />
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
