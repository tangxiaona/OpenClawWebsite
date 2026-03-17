import {
  TelegramIcon, DiscordIcon, SlackIcon, FeishuIcon, WeComIcon,
  QQIcon, TeamsIcon, MatrixIcon, DingTalkIcon,
} from "../icons";

const PLATFORMS = [
  { name: "Telegram", Icon: TelegramIcon },
  { name: "Discord", Icon: DiscordIcon },
  { name: "Slack", Icon: SlackIcon },
  { name: "飞书", Icon: FeishuIcon },
  { name: "企业微信", Icon: WeComIcon },
  { name: "QQ", Icon: QQIcon },
  { name: "钉钉", Icon: DingTalkIcon },
  { name: "Teams", Icon: TeamsIcon },
  { name: "Matrix", Icon: MatrixIcon },
];

export default function Platforms() {
  return (
    <section id="platforms">
      <div style={{ textAlign: "center" }}>
        <div className="section-tag fade-in">聊天平台</div>
      </div>
      <h2 className="section-title fade-in">覆盖 9 大聊天平台</h2>
      <p className="section-subtitle fade-in">一处配置，多端响应</p>
      <div className="platform-grid fade-in">
        {PLATFORMS.map((p) => (
          <div key={p.name} className="platform-item">
            <div className="platform-item-icon"><p.Icon /></div>
            <div className="platform-item-name">{p.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
