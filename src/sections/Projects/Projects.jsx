import styles from './ProjectsStyles.module.css';
import viberr from '../../assets/viberr.jpeg';
import freshBurger from '../../assets/fresh-burger.jpg';
import hipsster from '../../assets/hipsster.png';
import ProjectCard from '../../common/ProjectCard';

function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          src={viberr}
          link="https://delta-iot-deploy.onrender.com"
          h3="HRMS-App"
          p="HR-App"
        />
        <ProjectCard
          src={freshBurger}
          link="https://bms-new-v4sm.onrender.com/"
          h3="Book My Show"
          p="Ticketing-App"
        />
        <ProjectCard
          src={hipsster}
          link="https://venerable-mooncake-e78784.netlify.app/"
          h3="IMDB Clone"
          p="Movies App"
        />
      </div>
    </section>
  );
}

export default Projects;