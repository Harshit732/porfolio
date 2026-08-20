import { FiCode, FiDatabase, FiCheckSquare, FiFolder, FiZap, FiCalendar, FiLayers } from "react-icons/fi";
import RevealOnScroll from "./RevealOnScroll";
import AnimatedCounter from "./AnimatedCounter";
import { stats } from "@/data/skills";
import styles from "./About.module.css";

const STAT_ICONS = [FiFolder, FiZap, FiCalendar, FiLayers];

const PILLARS = [
  {
    icon: FiCode,
    title: "Full-Stack Web",
    desc: "React, Next.js and MongoDB apps with real auth, dashboards and email delivery.",
  },
  {
    icon: FiDatabase,
    title: "Data & Automation",
    desc: "Python and SQL pipelines, Power BI reporting, telecom KPI analysis.",
  },
  {
    icon: FiCheckSquare,
    title: "Test Engineering",
    desc: "Selenium + Page Object Model frameworks for maintainable UI test suites.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <RevealOnScroll>
          <span className="eyebrow">About Me</span>
          <h2 className="section-heading">
            From <span className="gradient-text">circuits</span> to{" "}
            <span className="gradient-text">code</span>
          </h2>
          <p className="section-sub">
            Electronics &amp; Communication engineer with hands-on programming
            experience — now focused on building full-stack web products.
          </p>
        </RevealOnScroll>

        <div className={styles.layout}>
          <RevealOnScroll delay={0.1} className={styles.bioCol}>
            <p>
              I started on the hardware and networks side of engineering, and
              picked up web development along the way — now most of my time
              goes into building full-stack products with React, Next.js and
              MongoDB, while my ECE background still shows up in the data and
              telecom-automation projects I ship on the side.
            </p>
            <p>
              Across 28 public repositories, that ranges from a full ed-tech
              platform with real authentication, to hospital and restaurant
              sites, to Python scripts that turn telecom network data into SLA
              reports. I like projects where the interesting part is the state
              management, not just the styling.
            </p>

            <div className={styles.pillars}>
              {PILLARS.map(({ icon: Icon, title, desc }) => (
                <div className={`card ${styles.pillar}`} key={title}>
                  <Icon className={styles.pillarIcon} />
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          <div className={styles.statsGrid}>
            {stats.map((s, i) => {
              const Icon = STAT_ICONS[i];
              return (
                <RevealOnScroll
                  key={s.label}
                  delay={0.15 + i * 0.08}
                  className={`card ${styles.statCard}`}
                >
                  <Icon className={styles.statIcon} />
                  <div className={styles.statValue}>
                    <AnimatedCounter value={s.value} isYear={s.isYear} />
                    {!s.isYear && "+"}
                  </div>
                  <div className={styles.statLabel}>{s.label}</div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
