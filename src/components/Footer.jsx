import portfolioData from "../data/portfolioData";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>{portfolioData.personal.name}</p>
        <div className="footer-links">
          <a href={portfolioData.personal.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`mailto:${portfolioData.personal.email}`}>
            {portfolioData.personal.email}
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
