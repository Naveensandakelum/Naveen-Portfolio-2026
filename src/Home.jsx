
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Sparkles,
} from "lucide-react";

function Home() {
  const heroRef = useRef(null);
  const [robotRed, setRobotRed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (event) => {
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
  };

  return (
    <main ref={heroRef} onMouseMove={handleMouseMove}>
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      {/* FLOATING CARTOON SCENE */}
      <div className="floating-scene">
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

        <div className="planet planet-one" />
        <div className="planet planet-two" />
        <div className="planet planet-three" />

        <span className="space-star star-one">✦</span>
        <span className="space-star star-two">✧</span>
        <span className="space-star star-three">✦</span>
        <span className="space-star star-four">✧</span>
      </div>

      {/* HERO SECTION */}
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
            <a href="/projects" className="primary-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="/contact" className="secondary-button">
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

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <ArrowUpRight size={19} />
            </a>

            <a
              href="mailto:naveensandakalum2@gmail.com"
              aria-label="Email"
            >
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

        <a href="/about" className="scroll-indicator">
          <ArrowDown size={17} />
          Explore About Me
        </a>
      </section>

      {/* HOME PAGE SECTIONS */}
      <About />
      <Skills />
      <Projects />
      <Contact />

    </main>
  );
}

export default Home;
