import SectionTitle from "../components/SectionTitle";
import portfolioData from "../data/portfolioData";

function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionTitle
          label="Achievements"
          title="Recognition"
          text="A result that highlights practical problem-solving and competitive cybersecurity skills."
        />

        <div className="achievement-card">
          <h3>{portfolioData.achievements[0].title}</h3>
          <p>{portfolioData.achievements[0].description}</p>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
