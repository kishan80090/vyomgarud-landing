import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} VyomGarud. All rights reserved.</p>
      <p className="footer-subtext">Built with React</p>
    </footer>
  );
}
