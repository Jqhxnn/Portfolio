"use client";

import { usePathname } from "next/navigation";

export default function Footer({ showGetInTouch = true, showProjectSection = true }) {
  const pathname = usePathname();
  const isPrivacyPage = pathname === "/privacy";

  return (
    <footer className={`footer${isPrivacyPage ? " footer--minimal" : ""}`}>
      <div className="container">
        <p className={"footer-text"}>
          Thanks for visiting my portfolio! If you have any questions or want to collaborate, feel free to reach out. The best way to contact me is through my contact form. You can also find me on GitHub and Modrinth. I look forward to connecting with you!
        </p>
        <div className="footer-bottom fade show">
          <p className="copyright">© 2026 Jqhxnn</p>

          <div className="social-links">
            <a
              href="https://github.com/Jqhxnn"
              target="_blank"
              className="social-link"
            >
              GitHub
            </a>
            <a href="/privacy" className="social-link">
              Privacy
            </a>
          </div>

          <span className="nextjs-credit">Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}