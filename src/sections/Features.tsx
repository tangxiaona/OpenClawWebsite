const FEATURES = [
  {
    icon: "🚀",
    title: "一键安装",
    desc: "引导式安装向导，自动检测环境，快速模式 3 分钟完成部署。实时终端日志，安装过程透明可控。",
  },
  {
    icon: "🤖",
    title: "多模型支持",
    desc: "内置 Anthropic、OpenAI、Google、DeepSeek、智谱 GLM 等 12 家主流 AI 模型提供商，一键切换。",
  },
  {
    icon: "💬",
    title: "全平台接入",
    desc: "Telegram、Discord、Slack、飞书、企业微信、QQ、钉钉等 9 大聊天平台，一处配置多端响应。",
  },
  {
    icon: "🧩",
    title: "插件生态",
    desc: "ClawHub 插件广场，浏览和安装社区插件，扩展 AI 助手能力。搜索、安装、管理一站式完成。",
  },
  {
    icon: "💰",
    title: "余额监控",
    desc: "实时查询 API 账户余额，支持 DeepSeek、智谱、Moonshot 等提供商，定时自动刷新。",
  },
  {
    icon: "🔒",
    title: "安全可靠",
    desc: "API Key 本地加密存储，Tauri 2 + Rust 原生安全架构，数据不经过第三方服务器。",
  },
];

export default function Features() {
  return (
    <section id="features">
      <div style={{ textAlign: "center" }}>
        <div className="section-tag fade-in">核心功能</div>
      </div>
      <h2 className="section-title fade-in">为什么选择 EasyOpenClaw</h2>
      <p className="section-subtitle fade-in">强大功能，简单操作，让 AI 助手部署不再复杂</p>
      <div className="features-grid">
        {FEATURES.map((f, i) => (
          <div key={i} className="feature-card fade-in">
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
