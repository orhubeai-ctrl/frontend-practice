export default function SiteFooter() {
  return (
    <footer className="footer" id="footer">
      <span>БАРБЕР</span>
      <p>Мужские стрижки и уход за бородой</p>
      <span>© {new Date().getFullYear()}</span>
    </footer>
  );
}