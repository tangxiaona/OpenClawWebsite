import { useEffect } from "react";
import Hero from "./sections/Hero";
import Features from "./sections/Features";
import Showcase from "./sections/Showcase";
import Providers from "./sections/Providers";
import Platforms from "./sections/Platforms";
import Footer from "./sections/Footer";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-in, .fade-in-left, .fade-in-right").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="grid-bg" />
      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            width: 2 + Math.random() * 4,
            height: 2 + Math.random() * 4,
            left: `${Math.random() * 100}%`,
            bottom: `-${Math.random() * 20}%`,
            animationDuration: `${8 + Math.random() * 12}s`,
            animationDelay: `${Math.random() * 10}s`,
          }}
        />
      ))}
      <nav className="navbar">
        <div className="nav-brand">🦞 EasyOpenClaw</div>
        <div className="nav-links">
          <a href="#features">功能</a>
          <a href="#showcase">界面</a>
          <a href="#providers">模型</a>
          <a href="#platforms">平台</a>
        </div>
      </nav>
      <Hero />
      <Features />
      <Showcase />
      <Providers />
      <Platforms />
      <section style={{ textAlign: "center", paddingBottom: 60 }}>
        <div className="tech-row fade-in">
          <div className="tech-badge">Tauri 2</div>
          <div className="tech-badge">React 19</div>
          <div className="tech-badge">Rust</div>
          <div className="tech-badge">TypeScript</div>
          <div className="tech-badge">Vite 8</div>
        </div>
      </section>
      <div className="cta-section">
        <div className="glow-orb orange" style={{ top: "-30%", left: "30%" }} />
        <h2 className="fade-in">准备好部署你的 AI 助手了吗？</h2>
        <p className="fade-in">下载 EasyOpenClaw，3 分钟完成从安装到上线</p>
        <button className="btn-primary fade-in" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          立即开始
        </button>
      </div>
      <Footer />
    </>
  );
}
