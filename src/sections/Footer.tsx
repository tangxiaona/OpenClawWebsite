export default function Footer() {
  return (
    <footer className="footer">
      <p style={{ marginBottom: 8 }}>
        Built with{" "}
        <span style={{ color: "var(--accent)" }}>Tauri 2</span> +{" "}
        <span style={{ color: "var(--accent)" }}>React 19</span> +{" "}
        <span style={{ color: "var(--accent)" }}>Rust</span> +{" "}
        <span style={{ color: "var(--accent)" }}>TypeScript</span>
      </p>
      <p>&copy; {new Date().getFullYear()} EasyOpenClaw. All rights reserved.</p>
    </footer>
  );
}
