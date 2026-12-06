
import { ArrowUpRight } from "lucide-react";

function Projects() {
  return (
    <section className="projects-section section-container" id="projects">
      <span className="section-label">03 / SELECTED WORK</span>

      <div className="projects-heading">
        <div>
          <h2>
            My Creative <span className="gradient-text">Projects.</span>
          </h2>
          <p className="section-description">
            Exploring ideas and transforming them into meaningful digital
            experiences.
          </p>
        </div>
        <span className="project-count">06 PROJECTS</span>
      </div>

      <div className="project-grid">
        <article className="project-card">
          <div className="project-preview preview-one">
            <span className="preview-number">01</span>
            <div className="preview-content">
              <span>SOFTWARE SOLUTIONS</span>
              <h3>SOFTORA<span>.</span></h3>
              <p>Creative Digital Experiences</p>
            </div>
            <span className="preview-label">WEB DESIGN</span>
          </div>
          <div className="project-info">
            <div>
              <h3>Softora Website Design</h3>
              <p>Creative website design for a software development company.</p>
            </div>
            <span className="project-arrow"><ArrowUpRight size={21} /></span>
          </div>
          <div className="project-tags">
            <span>UI/UX Design</span><span>Web Design</span><span>Figma</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-preview preview-two">
            <span className="preview-number">02</span>
            <div className="preview-content">
              <span>SMART AGRICULTURE</span>
              <h3>CINNA BUDDY</h3>
              <p>Your Cinnamon Knowledge Assistant</p>
            </div>
            <span className="preview-label">MOBILE APP</span>
          </div>
          <div className="project-info">
            <div>
              <h3>Cinna Buddy</h3>
              <p>A Q&A application designed to help users understand cinnamon leaf diseases.</p>
            </div>
            <span className="project-arrow"><ArrowUpRight size={21} /></span>
          </div>
          <div className="project-tags">
            <span>App Design</span><span>UI/UX</span><span>Research</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-preview preview-three">
            <span className="preview-number">03</span>
            <div className="preview-content">
              <span>HOTEL MANAGEMENT</span>
              <h3>HotelFlow</h3>
              <p>Manage. Organize. Simplify.</p>
            </div>
            <span className="preview-label">WEB APP</span>
          </div>
          <div className="project-info">
            <div>
              <h3>HotelFlow</h3>
              <p>A hotel management system concept for managing hotel operations.</p>
            </div>
            <span className="project-arrow"><ArrowUpRight size={21} /></span>
          </div>
          <div className="project-tags">
            <span>Dashboard</span><span>UI Design</span><span>Web App</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-preview preview-four">
            <span className="preview-number">04</span>
            <div className="preview-content">
              <span>SMART TRANSPORT</span>
              <h3>SchoolTrack</h3>
              <p>Smarter School Transportation</p>
            </div>
            <span className="preview-label">APP CONCEPT</span>
          </div>
          <div className="project-info">
            <div>
              <h3>Smart School Transport</h3>
              <p>A digital concept for organizing and monitoring school transport services.</p>
            </div>
            <span className="project-arrow"><ArrowUpRight size={21} /></span>
          </div>
          <div className="project-tags">
            <span>Mobile UI</span><span>UX Design</span><span>Figma</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-preview preview-five">
            <span className="preview-number">05</span>
            <div className="preview-content">
              <span>BUSINESS MANAGEMENT</span>
              <h3>POS DASHBOARD</h3>
              <p>Business Insights at a Glance</p>
            </div>
            <span className="preview-label">DASHBOARD</span>
          </div>
          <div className="project-info">
            <div>
              <h3>POS Dashboard</h3>
              <p>A dashboard interface concept for viewing sales and business information.</p>
            </div>
            <span className="project-arrow"><ArrowUpRight size={21} /></span>
          </div>
          <div className="project-tags">
            <span>Dashboard UI</span><span>Data Design</span><span>Figma</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-preview preview-six">
            <span className="preview-number">06</span>
            <div className="preview-content">
              <span>COMMUNITY PLATFORM</span>
              <h3>VOLUNTEER HUB</h3>
              <p>Connect. Contribute. Make a Difference.</p>
            </div>
            <span className="preview-label">WEB APP</span>
          </div>
          <div className="project-info">
            <div>
              <h3>Volunteer Coordination</h3>
              <p>A platform concept for connecting volunteers and organizing activities.</p>
            </div>
            <span className="project-arrow"><ArrowUpRight size={21} /></span>
          </div>
          <div className="project-tags">
            <span>UX Research</span><span>UI Design</span><span>Web App</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Projects;
