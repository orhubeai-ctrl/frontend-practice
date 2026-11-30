export default function SiteHeader() {
  return (
    <header className="header">
      <a className="logo" href="#" aria-label="ÉLAIRE — главная">ÉLAIRE</a>
      <nav className="navigation" aria-label="Основная навигация">
        <a href="#main">Главная</a>
        <a href="#service">Услуги</a>
        <a href="#master">Мастера</a>
        <a href="#footer">Контакты</a>
      </nav>
      <a className="header-phone" href="tel:+78005553535">8 800 555-35-35</a>
    </header>
  );
}