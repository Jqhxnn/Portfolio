import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Image from "next/image";

export const metadata = {
  title: "Projects",
  description: "A collection of projects I've worked on.",
};

export default function Projects() {
  return (
    <>
      <Navbar />

      <section id="projects" className="section">
        <div className="container">
          <div className="section-top fade show">
            <br />
            <br />
            <br />
            <h1>Projects</h1>
          </div>

          <div className="projects">
            <div className="project fade show">
              <div className="project-top">
                <span className="project-year">2026</span>
                <div className="project-tags">
                  <span className="tech-tag">Java</span>
                  <span className="tech-tag">Spigot</span>
                </div>
              </div>

              <h3>DonutCore</h3>

              <p>
                A Minecraft server core with modular features, custom commands,
                and server links integration. I update it sometimes when I have an idea for a feature.
              </p>

              <a
                href="https://github.com/Jqhxnn/Donut.Core"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>

            <div className="project fade show">
              <div className="project-top">
                <span className="project-year">2026</span>
                <div className="project-tags">
                  <span className="tech-tag">Next.js</span>
                  <span className="tech-tag">React</span>
                </div>
              </div>

              <h3>RA Kaden Website</h3>

              <Image src={"/kaden.webp"} alt="RA Kaden" width={1919} height={994} className={"project-image"} lazyload />

              <p>
                RA Kaden is a legal services website that provides information and resources for clients.
              </p>

              <a
                  href="https://kaden.jqhxnn.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
              >
                View Project
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>

            <div className="project fade show">
              <div className="project-top">
                <span className="project-year">2026</span>
                <div className="project-tags">
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">NPM</span>
                </div>
              </div>

              <h3>cli-snake</h3>

              <Image src={"/snake.webp"} alt="cli-snake preview" width={413} height={356} className={"project-image"} lazyload />

              <p>
                This is a terminal application developed in JavaScript that allows you to play snake in your terminal. I created this project for fun because I wanted a fun way to play snake.
              </p>

              <a
                href="https://github.com/Jqhxnn/cli-snake"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
              <br />
              <a
                href="/snake"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on NPM
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>

            <div className="project fade show">
              <div className="project-top">
                <span className="project-year">2026</span>
                <div className="project-tags">
                  <span className="tech-tag">Next.js</span>
                  <span className="tech-tag">React</span>
                </div>
              </div>

              <h3>Portfolio Website</h3>

              <p>
                This site. My first Next.js project, built while learning the
                framework. I am always improving it as I learn more.
              </p>

              <a
                href="https://github.com/Jqhxnn/Portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>

            <div className="project fade show">
              <div className="project-top">
                <span className="project-year">2026</span>
                <div className="project-tags">
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">NPM</span>
                </div>
              </div>

              <h3>UCCLI</h3>

              <Image src={"/uccli_help.webp"} alt="UCCLI Help" width={444} height={172} className={"project-image"} lazyload />

              <p>
                UCCLI is a terminal application that lets you convert units with simple commands.
              </p>

              <a
                href="https://github.com/Jqhxnn/UCCLI"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
              <br />
              <a
                  href="/uccli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on NPM
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>

              </a>
            </div>

            <div className="project fade show">
              <div className="project-top">
                <span className="project-year">2025</span>
                <div className="project-tags">
                  <span className="tech-tag">Java</span>
                  <span className="tech-tag">Spigot</span>
                </div>
              </div>

              <h3>BlockPreventer</h3>

              <Image src={"/blockprev.gif"} alt="BlockPreventer Demo" width={640} height={360} className={"project-image"} lazyload />

              <p>
                BlockPreventer is a Minecraft plugin that disabled block breaking for players.
              </p>

              <a
                href="https://github.com/Jqhxnn/BlockPreventer"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
