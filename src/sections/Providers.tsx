import {
  AnthropicIcon, OpenAIIcon, GoogleIcon, MistralIcon, XAIIcon,
  DeepSeekIcon, QwenIcon, MoonshotIcon, GroqIcon, OpenRouterIcon, OllamaIcon,
} from "../icons";

// GLM icon inline
const GLMIcon = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none">
    <rect width="24" height="24" rx="6" fill="#1A56DB"/>
    <path d="M12 5a7 7 0 100 14 7 7 0 000-14zm0 2a5 5 0 014.9 4H13v-2.5a.5.5 0 00-1 0V11H7.1A5 5 0 0112 7zm-5 6h5.5v2.5a.5.5 0 001 0V13h3.4A5 5 0 0112 17a5 5 0 01-5-4z" fill="#fff"/>
  </svg>
);

const PROVIDERS = [
  { name: "Anthropic", Icon: AnthropicIcon },
  { name: "OpenAI", Icon: OpenAIIcon },
  { name: "Google", Icon: GoogleIcon },
  { name: "Mistral", Icon: MistralIcon },
  { name: "xAI", Icon: XAIIcon },
  { name: "DeepSeek", Icon: DeepSeekIcon },
  { name: "智谱 GLM", Icon: GLMIcon },
  { name: "Qwen", Icon: QwenIcon },
  { name: "Moonshot", Icon: MoonshotIcon },
  { name: "Groq", Icon: GroqIcon },
  { name: "OpenRouter", Icon: OpenRouterIcon },
  { name: "Ollama", Icon: OllamaIcon },
];

export default function Providers() {
  const items = [...PROVIDERS, ...PROVIDERS];
  return (
    <section id="providers">
      <div style={{ textAlign: "center" }}>
        <div className="section-tag fade-in">模型生态</div>
      </div>
      <h2 className="section-title fade-in">支持 12 家模型提供商</h2>
      <p className="section-subtitle fade-in">主流 AI 模型一键接入，随时切换</p>
      <div className="provider-scroll">
        <div className="provider-track">
          {items.map((p, i) => (
            <div key={i} className="provider-item">
              <p.Icon />
              <span>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
