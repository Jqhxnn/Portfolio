import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Privacy - Jqhxnn",
  description: "Privacy policy and third-party services used on this portfolio.",
};

export default function Privacy() {
  return (
    <>
      <Navbar />

        <section id="privacy" className="section">
          <div className="container">

            <div className="section-top fade show">
              <br />
              <br />
              <br />
              <h1>Privacy</h1>
            </div>

            <p className="about-text">
              This portfolio uses a small number of third-party services to provide functionality and display content. Some of these services may process technical information such as IP addresses, browser details, and request metadata when you visit the site.
            </p>

            <p className="about-text">
              Where personal data is processed outside the European Union, appropriate safeguards are used in accordance with applicable data protection laws, including the GDPR where relevant.
            </p>

            <h2>Third-Party Services</h2>
						<br />

            <div className="projects">

              <div className="project fade show">
                <div className="project-top">
                  <span className="project-year">Service</span>
                  <div className="project-tags">
                    <span className="tech-tag">Self-hosted</span>
                    <span className="tech-tag">Typography</span>
                  </div>
                </div>

                <h3>Fonts</h3>

                <p>
                  The Inter and IBM Plex Mono font files are stored with this site and served from this site&#39;s own domain. Your browser does not request these fonts from Google, so Google does not receive your IP address or browser details through font loading.
                </p>
              </div>

              <div className="project fade show">
                <div className="project-top">
                  <span className="project-year">Service</span>
                  <div className="project-tags">
                    <span className="tech-tag">Discord</span>
                    <span className="tech-tag">Contact Form</span>
                  </div>
                </div>

                <h3>Discord</h3>

                <p>
                  If you submit the contact form, your name, email address, and message are sent from this site&#39;s server to a private Discord channel using a webhook. Discord processes this information to deliver the message. Please do not include sensitive information in your submission.
                </p>

                <a
                  href="https://discord.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Privacy Policy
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
                  <span className="project-year">Service</span>
                  <div className="project-tags">
                    <span className="tech-tag">Last.fm</span>
                    <span className="tech-tag">Music Integration</span>
                  </div>
                </div>

                <h3>Last.fm</h3>

                <p>
                  This site displays currently playing and recently played tracks using data from Last.fm. These requests are performed server-side only, meaning your browser does not communicate directly with Last.fm through this feature.
                </p>

                <a
                  href="https://www.last.fm/legal/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Privacy Policy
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
                  <span className="project-year">Service</span>
                  <div className="project-tags">
                    <span className="tech-tag">Vercel</span>
                    <span className="tech-tag">Hosting & Analytics</span>
                  </div>
                </div>

                <h3>Vercel</h3>

                <p>
                  This site is hosted on Vercel and may use Vercel Analytics and Speed Insights to understand site performance and usage. Vercel may process technical information such as IP addresses, browser characteristics, pages visited, and performance metrics.
                </p>

                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Privacy Policy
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
						<br />

            <h2>Cookies</h2>
            <p className="about-text">
              This site does not use cookies for advertising or user tracking. However, third-party providers may use cookies or similar technologies as part of delivering their services.
            </p>

            <h2>Your Rights</h2>
            <p className="about-text">
              If you are located in the European Economic Area, United Kingdom, or another jurisdiction with applicable privacy rights, you may have the right to request access to, correction of, restriction of, or deletion of personal data processed about you, subject to legal limitations.
            </p>

            <h2>Contact</h2>
            <p className="about-text">
              If you have any questions about privacy or data processing on this site, please contact me using the contact information provided below.
              <br /><br />
              Johann Schneider<br />
              E-Mail:{" "}
              <a href="mailto:contact@jqhxnn.me" className="mail">
                contact@jqhxnn.me
              </a>
            </p>
          </div>
        </section>
      <Footer showGetInTouch={false} showProjectSection={false} />
    </>
  );
}
