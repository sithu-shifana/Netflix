import "../componentCSS/footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="social-icons">
        <span>📘</span>
        <span>📸</span>
        <span>🐦</span>
        <span>▶️</span>
      </div>

      <div className="footer-links">

        <ul>
          <li>Audio Description</li>
          <li>Investor Relations</li>
          <li>Legal Notices</li>
        </ul>

        <ul>
          <li>Help Centre</li>
          <li>Jobs</li>
          <li>Cookie Preferences</li>
        </ul>

        <ul>
          <li>Gift Cards</li>
          <li>Terms of Use</li>
          <li>Corporate Information</li>
        </ul>

        <ul>
          <li>Media Centre</li>
          <li>Privacy</li>
          <li>Contact Us</li>
        </ul>

      </div>

      <p className="copyright">
        © 1997-2026 Netflix, Inc.
      </p>

    </footer>
  );
}
