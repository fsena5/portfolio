import ExperienceCard from "../components/ExperienceCard";
import SectionTitle from "../components/SectionTitle";
import portfolioData from "../data/portfolioData";

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle
          label="Experience"
          title="Internship Experience"
          text="Professional exposure across frontend development and cybersecurity practice."
        />

        <div className="experience-list">
          {portfolioData.experience.map((item) => (
            <ExperienceCard key={`${item.role}-${item.company}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
