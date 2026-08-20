import { motion } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";
import { skills } from "@/data/skills";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <RevealOnScroll>
          <span className="eyebrow">Skills</span>
          <h2 className="section-heading">Where the hours actually go</h2>
          <p className="section-sub">
            Rough proportions across 28 shipped repos — JavaScript and React
            lead, with Python and Java showing up in the data and testing
            projects.
          </p>
        </RevealOnScroll>

        <div className={styles.grid}>
          {skills.map((skill, i) => (
            <RevealOnScroll key={skill.name} delay={i * 0.08} className={styles.row}>
              <div className={styles.rowHead}>
                <span>{skill.name}</span>
                <span className={styles.pct}>{skill.level}%</span>
              </div>
              <div className={styles.track}>
                <motion.div
                  className={styles.fill}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
