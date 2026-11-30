export default function SiteHeader() {
  return (
    <header className="header">
      <a className="logo" href="#" aria-label="Барбершоп — главная">БАРБЕР</a>
      <nav className="navigation" aria-label="Основная навигация">
        <a href="#main">Главная</a>
        <a href="#service">Услуги</a>
        <a href="#master">Барберы</a>
        <a href="#footer">Контакты</a>
      </nav>
      <a className="header-phone" href="#booking">Записаться</a>
    </header>
  );
}