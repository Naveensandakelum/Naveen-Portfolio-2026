
import {
  Mail,
  ArrowUpRight,
  ArrowDown,
} from "lucide-react";

function Contact() {
  return (
    <section className="contact-section section-container" id="contact">
      <span className="section-label">04 / GET IN TOUCH</span>

      <div className="contact-content">
        <div className="contact-main">
          <div className="availability">
            <span className="availability-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <h2>
            Let's build
            <br />
            something <span className="gradient-text">great.</span>
          </h2>

          <p>
            Have a project in mind, a job opportunity or just want to connect?
            I'd love to hear from you.
          </p>

          <a
            href="mailto:naveensandakalum2@gmail.com"
            className="primary-button"
          >
            Send Me an Email <Mail size={18} />
          </a>
        </div>

        <div className="contact-details">
          <div className="contact-detail-card">
            <span>EMAIL</span>
            <a href="mailto:naveensandakalum2@gmail.com">
              naveensandakalum2@gmail.com
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-detail-card">
            <span>LINKEDIN</span>
            <a
              href="https://www.linkedin.com/in/naveen-sandakalum-909977332/"
              target="_blank"
              rel="noreferrer"
            >
              Connect with me
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-detail-card">
            <span>GITHUB</span>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              View my GitHub
              <ArrowUpRight size={17} />
            </a>
          </div>

          <a
            href="/Naveen-Sandakalum-CV.pdf"
            download
            className="cv-download-button"
          >
            <span>
              <strong>Download My CV</strong>
              <small>PDF Document</small>
            </span>
            <ArrowDown size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
