export default function SiteFooter() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-brand">
        <strong>CUT / CLUB</strong>
        <span>Твой стиль. Твои правила.</span>
      </div>
      <nav className="footer-nav" aria-label="Навигация в подвале">
        <a href="#main">Главная</a>
        <a href="#service">Услуги</a>
        <a href="#master">Мастера</a>
        <a href="#footer">Контакты</a>
      </nav>
      <div className="footer-contacts">
        <a href="tel:+79000000000">+7 (900) 000-00-00</a>
        <span>Ежедневно 10:00–21:00</span>
        <span>г. Москва, ул. Барберская, 10</span>
      </div>
      <p className="footer-copy">© 2026 CUT / CLUB. Все права защищены.</p>
    </footer>
  );
}