
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  Sparkles,
} from "lucide-react";
import "./App.css";
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [robotRed, setRobotRed] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-item", {
        y: -20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".hero-content > *", {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.16,
        delay: 0.3,
        ease: "power3.out",
      });

      gsap.from(".hero-visual", {
        scale: 0.85,
        opacity: 0,
        duration: 1.2,
        delay: 0.5,
        ease: "power3.out",
      });
      gsap.utils.toArray(
  ".about-header, .about-details, .skills-heading, .skill-card, .projects-heading, .project-card, .contact-content"
).forEach((element) => {
  gsap.from(element, {
    y: 45,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: element,
      start: "top 88%",
      toggleActions: "play none none none",
    },
  });
});
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
   <main
  ref={heroRef}
  onMouseMove={(event) => {
    const minion = document.querySelector(".minion-character");

if (minion) {
  const minionX = Math.min(
    Math.max(event.clientX - 60, 0),
    window.innerWidth - 150
  );

  const minionY = Math.min(
    Math.max(event.clientY - 60, 0),
    window.innerHeight - 150
  );

  minion.style.left = `${minionX}px`;
  minion.style.top = `${minionY}px`;
}
    const robot = document.querySelector(".robot-one");

    if (robot) {
      const x = ((event.clientX / window.innerWidth) - 0.5) * 6;
      const y = ((event.clientY / window.innerHeight) - 0.5) * 6;

      robot.style.setProperty("--look-x", `${x}px`);
      robot.style.setProperty("--look-y", `${y}px`);
    }
  }}
>

      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />


{/* FLOATING 3D SCENE */}

<div className="floating-scene">

  {/* 3D Cartoon Robot */}
  <div
    className={`robot robot-one ${robotRed ? "robot-angry" : ""}`}
    onClick={() => setRobotRed(!robotRed)}
    role="button"
    tabIndex={0}
    aria-label="Change robot color"
    onKeyDown={(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setRobotRed(!robotRed);
      }
    }}
  >
    <div className="robot-antenna" />

    <div className="robot-head">
      <div className="robot-ear ear-left" />
      <div className="robot-ear ear-right" />

      <div className="robot-face">
        <span />
        <span />
        <div className="robot-mouth" />
      </div>
    </div>

    <div className="robot-body">
      <div className="robot-core" />
    </div>

    <div className="robot-arm arm-left" />
    <div className="robot-arm arm-right" />
  </div>


  {/* Floating Planets */}
  <div className="planet planet-one" />
  <div className="planet planet-two" />
  <div className="planet planet-three" />

  {/* Floating Stars */}
  <span className="space-star star-one">✦</span>
  <span className="space-star star-two">✧</span>
  <span className="space-star star-three">✦</span>
  <span className="space-star star-four">✧</span>

</div>


      <header className="navbar">
        <a href="#home" className="logo nav-item">
          N<span>.</span>
        </a>

<nav className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
  {navLinks.map(([name, link]) => (
    <a
      className="nav-item"
      href={link}
      key={name}
      onClick={() => setMenuOpen(false)}
    >
      {name}
    </a>
  ))}
</nav>

        <a href="#contact" className="nav-contact nav-item">
          Let's Talk <ArrowUpRight size={16} />
        </a>

<button
  className="mobile-menu"
  aria-label={menuOpen ? "Close menu" : "Open menu"}
  aria-expanded={menuOpen}
  onClick={() => setMenuOpen(!menuOpen)}
>
  <Menu size={23} />
</button>
      </header>

      <section className="hero section-container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            Available for opportunities
          </div>

          <p className="eyebrow">
            <Sparkles size={15} /> HELLO, I'M NAVEEN
          </p>

<h1>
  Hi, I'm
  <br />
  <span className="gradient-text">Naveen</span>
  <br />
  Sandakalum.
</h1>
          <p className="hero-description">
  UI/UX Designer & Frontend Developer crafting modern,
  user-friendly digital experiences through thoughtful design
  and creative technology.
</p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me <Mail size={17} />
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/naveen-sandakalum-909977332/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <ArrowUpRight size={19} />
            </a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
              <ArrowUpRight size={19} />
            </a>
            <a href="mailto:naveensandakalum2@gmail.com" aria-label="Email">
              <Mail size={19} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="profile-card">
            <div className="card-top">
              <span>PORTFOLIO / 2026</span>
              <Sparkles size={18} />
            </div>

            <div className="profile-art">
             <div className="art-circle">
  <img src="/naveen.jpeg" alt="Naveen Sandakalum" />
</div>
              <div className="art-line line-one" />
              <div className="art-line line-two" />
              <div className="art-dot dot-one" />
              <div className="art-dot dot-two" />
            </div>

            <div className="profile-info">
              <div>
                <h3>Naveen Sandakalum</h3>
                <p>Designer & Developer</p>
              </div>
              <div className="profile-icon">
                <ArrowUpRight size={21} />
              </div>
            </div>
          </div>

          <div className="floating-tag tag-top">
            <span className="tag-icon">✳</span>
            Creative Thinking
          </div>

          <div className="floating-tag tag-bottom">
            <span className="tag-icon">⌘</span>
            Digital Craft
          </div>

          <div className="visual-caption">IDEAS INTO INTERFACES.</div>
        </div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={17} />
          Scroll to explore
        </a>
      </section>

  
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

      <footer className="footer section-container">
        <a href="#home" className="logo">N<span>.</span></a>
        <p>© 2026 Naveen Sandakalum. All rights reserved.</p>
        <a href="#home" className="back-top">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </main>
  );
}

export default App;
