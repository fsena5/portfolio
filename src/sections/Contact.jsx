import SectionTitle from "../components/SectionTitle";
import portfolioData from "../data/portfolioData";

function Contact() {
  const { email, phone, github } = portfolioData.personal;

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle
          label="Contact"
          title="Let's Work Together"
          text="If you want a dedicated developer with MERN skills and security awareness, feel free to reach out."
        />

        <div className="contact-card">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={`tel:${phone}`}>{phone}</a>
          <a href={github} target="_blank" rel="noreferrer">
            GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
