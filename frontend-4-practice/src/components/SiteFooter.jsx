export default function SiteFooter() {
  return (
    <footer className="footer" id="footer">
      <span>ÉLAIRE</span>
      <p>Красота начинается с заботы о себе</p>
      <span>© {new Date().getFullYear()}</span>
    </footer>
  );
}