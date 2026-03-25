function ExperienceCard({ item }) {
  return (
    <article className="experience-card">
      <div className="experience-head">
        <div>
          <h3>{item.role}</h3>
          <p className="experience-company">{item.company}</p>
        </div>
        <span className="experience-type">{item.type}</span>
      </div>

      <ul className="experience-points">
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

export default ExperienceCard;
