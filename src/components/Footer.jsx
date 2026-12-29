export default function Footer() {
  return (
    <footer>
      <div className="footer-links">
        <a href="#">DICE ROLLER</a>
        <a href="#">COLOR DICE</a>
        <a href="#">WHAT ARE DICE?</a>
        <a href="#">DICE GAMES</a>
      </div>
      <div className="footer-links">
        <a href="#">HOME</a>
        <a href="#">PRIVACY POLICY</a>
        <a href="#">AD-FREE LOGIN</a>
        <a href="#">SPONSOR LOGIN</a>
      </div>
      <select className="lang-select">
        <option>CHANGE LANGUAGE</option>
        <option>English</option>
        <option>Русский</option>
      </select>
      <div className="copyright">© 2026 ONLINE-DICE.COM</div>
    </footer>
  );
}