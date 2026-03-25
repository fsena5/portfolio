import portfolioData from "../data/portfolioData";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-content">
        <a href="#home" className="logo">
          {portfolioData.personal.name}
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href={portfolioData.personal.github}
          target="_blank"
          rel="noreferrer"
          className="nav-btn"
        >
          GitHub
        </a>
      </div>
    </header>
  );
}

export default Navbar;
