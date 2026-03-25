import SkillCard from "../components/SkillCard";
import SectionTitle from "../components/SectionTitle";
import portfolioData from "../data/portfolioData";

function Skills() {
  const { skills } = portfolioData;

  const skillGroups = [
    { title: "Frontend", items: skills.frontend },
    { title: "Backend", items: skills.backend },
    { title: "Database", items: skills.database },
    { title: "Languages", items: skills.languages },
    { title: "Tools", items: skills.tools },
    { title: "Operating Systems", items: skills.os },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle
          label="Skills"
          title="Technical Strengths"
          text="A focused mix of development, tooling, and security-oriented technical skills."
        />

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <SkillCard key={group.title} title={group.title} items={group.items} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
