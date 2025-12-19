import { useEffect, useMemo, useRef, useState } from "react";

type Role = "user" | "assistant";
type Msg = { role: Role; content: string };

export default function Chatbot() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "What can I help you with today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, error]);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  async function send() {
    if (!canSend) return;

    const text = input.trim();
    setInput("");
    setError(null);

    const nextMessages: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const resp = await fetch("http://localhost:5174/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages })
      });

      if (!resp.ok) {
        setError("Failed to connect. Wait and try again later.");
        setLoading(false);
        return;
      }

      const data = (await resp.json()) as { reply?: string };
      setMessages([...nextMessages, { role: "assistant", content: data.reply ?? "..." }]);
    } catch {
      setError("Failed to connect. Wait and try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chatCard" aria-label="Chatbot">
      <div className="chatWindow" role="log" aria-live="polite">
        {messages.map((m, idx) => (
          <div key={idx} className="chatRow">
            <span className="chatTag">FRAM</span>
            <div className={m.role === "assistant" ? "bubble bubble--bot" : "bubble bubble--user"}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="chatRow">
            <span className="chatTag">FRAM</span>
            <div className="bubble bubble--bot">
              <span className="dots" aria-label="Loading">
                •••
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {error && (
        <div className="chatError" role="alert">
          {error}
        </div>
      )}

      <div className="chatInputBar">
        <label className="srOnly" htmlFor="chatInput">
          Message
        </label>
        <input
          id="chatInput"
          className="chatInput"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
          disabled={loading}
        />
        <button className="sendBtn" onClick={send} disabled={!canSend} aria-label="Send message">
          ↑
        </button>
      </div>

      <p className="chatNote">
        Please don’t share sensitive personal information.
      </p>
    </div>
  );
}