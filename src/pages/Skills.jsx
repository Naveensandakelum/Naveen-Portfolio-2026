
function Skills() {
  return (
    <section className="skills-section section-container" id="skills">
      <span className="section-label">02 / MY EXPERTISE</span>

      <div className="skills-heading">
        <h2>
          Skills & <span className="gradient-text">Technologies.</span>
        </h2>
        <p>
          A combination of creative design skills and technical knowledge
          that helps me turn ideas into digital experiences.
        </p>
      </div>

      <div className="skills-grid">
        <article className="skill-card">
          <div className="skill-card-top">
            <span className="skill-icon">✳</span>
            <span className="skill-number">01</span>
          </div>
          <h3>UI/UX Design</h3>
          <p>Designing intuitive and user-friendly digital experiences.</p>
          <div className="skill-tags">
            <span>User Research</span>
            <span>Wireframing</span>
            <span>Prototyping</span>
            <span>Visual Hierarchy</span>
            <span>Design Systems</span>
            <span>Responsive Design</span>
          </div>
        </article>

        <article className="skill-card">
          <div className="skill-card-top">
            <span className="skill-icon">⌘</span>
            <span className="skill-number">02</span>
          </div>
          <h3>Design Tools</h3>
          <p>Creating professional interfaces and visual concepts.</p>
          <div className="skill-tags">
            <span>Figma</span>
            <span>Adobe Photoshop</span>
            <span>Adobe Fresco</span>
            <span>Canva</span>
          </div>
        </article>

        <article className="skill-card">
          <div className="skill-card-top">
            <span className="skill-icon">&lt;/&gt;</span>
            <span className="skill-number">03</span>
          </div>
          <h3>Frontend Development</h3>
          <p>Building responsive and interactive web interfaces.</p>
          <div className="skill-tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>GSAP</span>
          </div>
        </article>

        <article className="skill-card">
          <div className="skill-card-top">
            <span className="skill-icon">◈</span>
            <span className="skill-number">04</span>
          </div>
          <h3>Other Skills</h3>
          <p>Supporting skills for effective project development.</p>
          <div className="skill-tags">
            <span>Problem Solving</span>
            <span>Communication</span>
            <span>Microsoft Office</span>
            <span>Creative Thinking</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Skills;
