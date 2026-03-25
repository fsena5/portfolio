import portfolioData from "../data/portfolioData";

function About() {
  const { summary, education, graduation, gpa } = portfolioData.about;

  return (
    <section id="about" className="about section">
      <div className="container">
        <p className="section-label">About Me</p>
        <h2 className="section-title">Professional Background</h2>
        <p className="section-text">{summary}</p>

        <div className="about-grid">
          <div className="about-card">
            <h3>Education</h3>
            <p>{education}</p>
            <p>{graduation}</p>
            <p>{gpa}</p>
          </div>

          <div className="about-card">
            <h3>Focus</h3>
            <p>MERN Stack Development</p>
            <p>Responsive Web Applications</p>
            <p>Cybersecurity Fundamentals</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
