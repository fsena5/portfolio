import portfolioData from "../data/portfolioData";

function Hero() {
  const { name, title, tagline, github, email } = portfolioData.personal;

  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <p className="hero-kicker">MERN Developer Portfolio</p>
        <h1>{name}</h1>
        <h2>{title}</h2>
        <p className="hero-text">{tagline}</p>

        <div className="hero-actions">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>
          <a href={`mailto:${email}`} className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-links">
          <a href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span>{email}</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
