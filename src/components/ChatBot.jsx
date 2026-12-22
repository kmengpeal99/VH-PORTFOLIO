import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import {
  profile,
  projects,
  skillCategories,
  contact,
  socialLinks,
  journey,
  whatIDo,
} from "../data/portfolioData";

const GREETING = `Hi! I'm a small assistant for ${profile.name}'s portfolio. Ask me about skills, projects, experience, or how to get in touch — or tap a topic below.`;

const QUICK_TOPICS = [
  { label: "Skills", reply: () => skillsReply() },
  { label: "Projects", reply: () => projectsReply() },
  { label: "About", reply: () => aboutReply() },
  { label: "Contact", reply: () => contactReply() },
  { label: "Experience", reply: () => experienceReply() },
];

function skillsReply() {
  const names = skillCategories
    .flatMap((category) => category.skills.map((s) => s.name))
    .join(", ");
  return `${profile.name} works with: ${names}.`;
}

function projectsReply() {
  const list = projects
    .map((p) => `• ${p.title} — ${p.description}`)
    .join("\n");
  return `Here are a few projects:\n${list}\n\nScroll to the Projects section to see more.`;
}

function aboutReply() {
  return profile.bio + (whatIDo.length ? `\n\nWhat ${profile.firstName} does: ${whatIDo.join(", ")}.` : "");
}

function experienceReply() {
  return `${journey.title} — ${journey.description}`;
}

function contactReply() {
  const parts = [`You can reach ${profile.firstName} at ${contact.email}`];
  if (contact.phone && !/your phone/i.test(contact.phone)) {
    parts.push(`or by phone at ${contact.phone}`);
  }
  if (socialLinks.telegram && !socialLinks.telegram.endsWith("t.me/")) {
    parts.push(`or on Telegram: ${socialLinks.telegram}`);
  }
  return parts.join(", ") + ". There's also a contact form further down this page — scroll to \"Get In Touch\" and I'll be waiting there too.";
}

function matchReply(rawText) {
  const text = rawText.toLowerCase();

  if (/\b(hi|hello|hey)\b/.test(text)) {
    return `Hello! Ask me about ${profile.firstName}'s skills, projects, experience, or how to get in touch.`;
  }
  if (/skill|tech|stack|know|language/.test(text)) return skillsReply();
  if (/project|work|portfolio|built|made/.test(text)) return projectsReply();
  if (/about|who|bio|background/.test(text)) return aboutReply();
  if (/experience|journey|education|study|learn/.test(text)) return experienceReply();
  if (/contact|email|phone|reach|hire|telegram|message/.test(text)) return contactReply();
  if (/thank/.test(text)) return "You're welcome! Anything else you'd like to know?";

  return `I'm not sure about that one — I can help with skills, projects, experience, or contact info. You can also scroll down to "Get In Touch" to message ${profile.firstName} directly.`;
}

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ sender: "bot", text: GREETING }]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  function pushBotReply(text) {
    setMessages((prev) => [...prev, { sender: "bot", text }]);
  }

  function handleTopic(topic) {
    setMessages((prev) => [...prev, { sender: "user", text: topic.label }]);
    setTimeout(() => pushBotReply(topic.reply()), 250);
  }

  function handleSend(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
    setInput("");
    setTimeout(() => pushBotReply(matchReply(trimmed)), 250);
  }

  return (
    <div className="chatbot-root">
      {open && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <span>{profile.firstName}'s Assistant</span>
            <button
              type="button"
              className="chatbot-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          <div className="chatbot-messages" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-bubble chatbot-${m.sender}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="chatbot-topics">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic.label}
                type="button"
                className="chatbot-topic"
                onClick={() => handleTopic(topic)}
              >
                {topic.label}
              </button>
            ))}
          </div>

          <form className="chatbot-input-row" onSubmit={handleSend}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              aria-label="Type your question"
            />
            <button type="submit" aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chatbot-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}

export default ChatBot;
