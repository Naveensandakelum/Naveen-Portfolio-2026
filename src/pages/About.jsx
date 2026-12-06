
import { ArrowUpRight, Sparkles } from "lucide-react";

function About() {
  return (
    <section className="about-section section-container" id="about">
      <span className="section-label">01 / ABOUT ME</span>

      <div className="about-header">
        <div className="about-intro">
          <h2>
            More than just
            <br />
            <span className="gradient-text">designing interfaces.</span>
          </h2>

          <p>
            I'm Naveen Sandakalum, a UI/UX Designer and Software
            Engineering undergraduate with a passion for building
            intuitive, user-centered digital experiences.
          </p>

          <p>
            With experience in UI/UX design and a growing foundation
            in frontend development, I combine creative thinking,
            visual design and technology to transform ideas into
            meaningful digital solutions.
          </p>

          <a href="mailto:naveensandakalum2@gmail.com" className="primary-button">
            Let's Connect <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="about-highlight">
          <div className="highlight-symbol">
            <Sparkles size={35} />
          </div>
          <h3>Think. Design. Create.</h3>
          <p>
            I believe great digital experiences begin with understanding
            people, solving problems and turning ideas into simple,
            meaningful solutions.
          </p>
          <span>CREATIVITY × TECHNOLOGY</span>
        </div>
      </div>

      <div className="about-details">
        <div className="detail-column">
          <h3 className="detail-heading">Education</h3>

          <article className="timeline-card">
            <span className="timeline-dot" />
            <span className="timeline-period">UNDERGRADUATE</span>
            <h4>BSc (Hons) Software Engineering</h4>
            <p>The Open University of Sri Lanka</p>
          </article>

          <article className="timeline-card">
            <span className="timeline-dot" />
            <span className="timeline-period">UNDERGRADUATE</span>
            <h4>Bachelor of Information Technology</h4>
            <p>University of Moratuwa</p>
          </article>
        </div>

        <div className="detail-column">
          <h3 className="detail-heading">Experience</h3>

          <article className="timeline-card">
            <span className="timeline-dot" />
            <span className="timeline-period">2024 – 2025</span>
            <h4>UI/UX Designer</h4>
            <p>Softora (Pvt) Ltd</p>
            <small>
              Interface design, wireframes, prototypes and user-focused
              digital experiences.
            </small>
          </article>

          <article className="timeline-card">
            <span className="timeline-dot" />
            <span className="timeline-period">2025 – 2026</span>
            <h4>Assistant Accountant</h4>
            <p>Leecom SCADA System (Pvt) Ltd</p>
            <small>
              Financial documentation, payment administration and
              banking-related coordination.
            </small>
          </article>
        </div>
      </div>
    </section>
  );
}

export default About;
