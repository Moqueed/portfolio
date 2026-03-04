import styles from "./HeroStyles.module.css";
import heroImg from "../../assets/hero-img.png";
import sun from "../../assets/sun.svg";
import moon from "../../assets/moon.svg";

// import twitterLight from '../../assets/twitter-light.svg';
// import twitterDark from '../../assets/twitter-dark.svg';
import leetcodeLight from "../../assets/leetcode-light.svg";
import leetcodeDark from "../../assets/leetcode-dark.svg";
import githubLight from "../../assets/github-light.svg";
import githubDark from "../../assets/github-dark.svg";
import linkedinLight from "../../assets/linkedin-light.svg";
import linkedinDark from "../../assets/linkedin-dark.svg";
import CV from "../../assets/cv.pdf";
import { useTheme } from "../../common/ThemeContext";

function Hero() {
  const { theme, toggleTheme } = useTheme();

  const themeIcon = theme === "light" ? sun : moon;
  // const twitterIcon = theme === 'light' ? twitterLight : twitterDark;
  const leetcodeIcon = theme === "light" ? leetcodeLight : leetcodeDark;
  const githubIcon = theme === "light" ? githubLight : githubDark;
  const linkedinIcon = theme === "light" ? linkedinLight : linkedinDark;

  return (
    <section id="hero" className={styles.container}>
      <div className={styles.colorModeContainer}>
        <img
          src={heroImg}
          className={styles.hero}
          alt="Profile picture of Mohd Moqueed Ahmed"
        />
        <img
          className={styles.colorMode}
          src={themeIcon}
          alt="Color mode icon"
          onClick={toggleTheme}
        />
      </div>
      <div className={styles.info}>
        <h1>
          Mohd
          <br />
          Moqueed
          <br />
          Ahmed
        </h1>
        <h2 className={styles.roleContainer}>
          <span className={styles.roleTrack}>
            <span>Frontend Developer</span>
            <span>MERN Stack Developer</span>
            <span>Frontend Developer</span>
          </span>
        </h2>

        <span>
          <a href="https://leetcode.com/u/user8992Mw/" target="_blank">
            <img src={leetcodeIcon} alt="Leetcode icon" />
          </a>
          <a href="https://github.com/Moqueed" target="_blank">
            <img src={githubIcon} alt="Github icon" />
          </a>
          <a
            href="https://www.linkedin.com/in/mohd-moqueed-ahmed-98070365/"
            target="_blank"
          >
            <img src={linkedinIcon} alt="Linkedin icon" />
          </a>
        </span>
        <p className={styles.description}>
          Full Stack Developer with 3 years of experience specializing in MERN
          stack applications. Focused on building scalable systems, clean APIs,
          and intuitive user interfaces.
        </p>
        <a href={CV} download>
          <button className="hover">Resume</button>
        </a>
      </div>
    </section>
  );
}

export default Hero;
