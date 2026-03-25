import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";
import portfolioData from "../data/portfolioData";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          label="Projects"
          title="Selected Work"
          text="Projects that reflect my experience in responsive interfaces, component-based architecture, and practical frontend development."
        />

        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
