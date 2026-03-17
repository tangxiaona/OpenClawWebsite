export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="glow-orb orange" style={{ top: "-20%", left: "20%" }} />
      <div className="glow-orb purple" style={{ top: "10%", right: "5%" }} />
      <div className="glow-orb blue" style={{ bottom: "10%", left: "50%" }} />
      <div className="hero-logo">🦞</div>
      <h1 className="hero-title">EasyOpenClaw</h1>
      <p className="hero-desc">
        一键部署你的 AI 助手到任何聊天平台。<br />
        支持 12 家模型提供商、9 大聊天渠道，可视化配置，零门槛上手。
      </p>
      <div className="hero-buttons">
        <button className="btn-primary" onClick={() => document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" })}>
          查看功能
        </button>
        <button className="btn-outline" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>
          了解更多
        </button>
      </div>
      <div className="hero-stats fade-in">
        <div>
          <div className="hero-stat-num">12+</div>
          <div className="hero-stat-label">模型提供商</div>
        </div>
        <div>
          <div className="hero-stat-num">9</div>
          <div className="hero-stat-label">聊天平台</div>
        </div>
        <div>
          <div className="hero-stat-num">3 min</div>
          <div className="hero-stat-label">快速部署</div>
        </div>
        <div>
          <div className="hero-stat-num">100%</div>
          <div className="hero-stat-label">可视化配置</div>
        </div>
      </div>
    </section>
  );
}
