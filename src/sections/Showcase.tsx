const SHOWCASES = [
  {
    tag: "仪表盘",
    title: "一目了然的控制中心",
    desc: "实时查看 Gateway 运行状态、当前模型、已绑定渠道数量。一键启停服务，所有核心指标尽在掌握。",
    items: ["Gateway 状态实时监控", "一键启动 / 停止服务", "模型与渠道概览"],
    img: "/screenshots/dashboard.png",
    reverse: false,
  },
  {
    tag: "模型配置",
    title: "12 家模型提供商，一键切换",
    desc: "内置 Anthropic、OpenAI、Google、DeepSeek、智谱 GLM 等主流 AI 模型，可视化配置 API Key，实时查询账户余额。",
    items: ["可视化模型选择面板", "API Key 安全存储", "账户余额实时查询"],
    img: "/screenshots/models.png",
    reverse: true,
  },
  {
    tag: "聊天平台",
    title: "9 大平台，一处配置多端响应",
    desc: "支持 Telegram、Discord、Slack、飞书、企业微信、QQ、钉钉等主流聊天平台，表单化配置，告别手动编辑 JSON。",
    items: ["表单化渠道配置", "多平台同时接入", "配置即时生效"],
    img: "/screenshots/platforms.png",
    reverse: false,
  },
  {
    tag: "插件广场",
    title: "ClawHub 插件生态",
    desc: "浏览和安装社区插件，扩展 AI 助手能力。搜索、安装、管理一站式完成，实时安装日志。",
    items: ["社区插件一键安装", "实时安装进度与日志", "插件搜索与分类"],
    img: "/screenshots/plugins.png",
    reverse: true,
  },
  {
    tag: "AI 对话",
    title: "内置多会话聊天",
    desc: "直接在应用内与 OpenClaw AI 助手对话，支持多会话管理、Markdown 渲染、会话历史持久化。",
    items: ["多会话独立管理", "Markdown 实时渲染", "会话历史自动保存"],
    img: "/screenshots/chat.png",
    reverse: false,
  },
  {
    tag: "安装向导",
    title: "3 分钟完成部署",
    desc: "引导式安装向导，自动检测环境，实时终端日志。快速模式一键搞定，自定义模式灵活配置。",
    items: ["自动环境检测", "流式安装日志", "快速 / 自定义双模式"],
    img: "/screenshots/setup.png",
    reverse: true,
  },
];

export default function Showcase() {
  return (
    <div className="showcase-section" id="showcase">
      {SHOWCASES.map((s, i) => (
        <div key={i} className={`showcase-item ${s.reverse ? "reverse" : ""}`}>
          <div className={`showcase-text ${s.reverse ? "fade-in-right" : "fade-in-left"}`}>
            <div className="section-tag">{s.tag}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <ul>
              {s.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={`showcase-img ${s.reverse ? "fade-in-left" : "fade-in-right"}`}>
            <img src={s.img} alt={s.title} loading="lazy" />
          </div>
        </div>
      ))}
    </div>
  );
}
