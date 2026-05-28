import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Bot } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./ChatBot.css";

const API_URL = "http://localhost:5000/api";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: 'Xin chào! Tôi là trợ lý AI của HN LAND. Bạn có thể hỏi mình bất cứ điều gì, hoặc nhờ mình tìm phòng. Ví dụ: "Tìm phòng ở Cầu Giấy giá khoảng 4 triệu".',
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await axios.post(`${API_URL}/chatbot`, { message: text });
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: data.reply, properties: data.properties },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatPrice = (price) => {
    if (price >= 1000000) {
      return `${(price / 1000000).toFixed(1).replace(".0", "")} triệu/tháng`;
    }
    return `${price.toLocaleString("vi-VN")}đ/tháng`;
  };

  return (
    <>
      <button
        className={`chatbot-bubble ${isOpen ? "chatbot-bubble--hidden" : ""}`}
        onClick={() => setIsOpen(true)}
        aria-label="Mở trợ lý tìm phòng"
      >
        <MessageCircle size={26} />
        <span className="chatbot-bubble__badge" />
      </button>

      <div className={`chatbot-panel ${isOpen ? "chatbot-panel--open" : ""}`}>
        <div className="chatbot-header">
          <div className="chatbot-header__info">
            <div className="chatbot-header__avatar"><Bot size={22} /></div>
            <div>
              <div className="chatbot-header__title">Trợ lý AI HN LAND</div>
              <div className="chatbot-header__status">HN LAND • Đang hoạt động</div>
            </div>
          </div>
          <button className="chatbot-header__close" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chatbot-msg chatbot-msg--${msg.role}`}>
              {msg.role === "bot" && <div className="chatbot-msg__avatar"><Bot size={16} /></div>}
              <div className="chatbot-msg__content">
                <div className="chatbot-msg__text">{msg.text}</div>
                {msg.properties?.length > 0 && (
                  <div className="chatbot-properties">
                    {msg.properties.map((p) => (
                      <Link
                        key={p._id}
                        to={`/property/${p._id}`}
                        className="chatbot-property-card"
                        onClick={() => setIsOpen(false)}
                      >
                        <div className="chatbot-property-card__img">
                          <img
                            src={
                              p.images?.[0]?.startsWith("http")
                                ? p.images[0]
                                : `${API_URL.replace("/api", "")}/uploads/${p.images?.[0]}`
                            }
                            alt={p.title}
                          />
                        </div>
                        <div className="chatbot-property-card__info">
                          <div className="chatbot-property-card__title">{p.title}</div>
                          <div className="chatbot-property-card__price">
                            {formatPrice(p.price)}
                          </div>
                          <div className="chatbot-property-card__meta">
                            {p.district?.name} • {p.roomArea}m²
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="chatbot-msg chatbot-msg--bot">
              <div className="chatbot-msg__avatar"><Bot size={16} /></div>
              <div className="chatbot-msg__content">
                <div className="chatbot-msg__typing">
                  <Loader2 size={16} className="chatbot-spinner" />
                  Đang xử lý yêu cầu của bạn...
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-input">
          <input
            ref={inputRef}
            type="text"
            placeholder="Nhập câu hỏi hoặc nhu cầu tìm phòng..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button onClick={handleSend} disabled={loading || !input.trim()}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </>
  );
};

export default ChatBot;
