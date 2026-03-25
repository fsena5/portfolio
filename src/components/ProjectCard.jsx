function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-top">
        <h3>{project.title}</h3>
        <div className="project-stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
      <p>{project.description}</p>
    </article>
  );
}

export default ProjectCard;
