import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiPython,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiGit,
} from "react-icons/si";
import styles from "./TechMarquee.module.css";

const TECHS = [
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiReact, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiPython, name: "Python" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiHtml5, name: "HTML5" },
  { icon: SiCss, name: "CSS3" },
  { icon: SiGit, name: "Git" },
];

export default function TechMarquee() {
  const track = [...TECHS, ...TECHS];

  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        {track.map(({ icon: Icon, name }, i) => (
          <div className={styles.item} key={`${name}-${i}`}>
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
