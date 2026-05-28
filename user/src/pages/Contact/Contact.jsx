import { useState, useEffect } from "react";
import axios from "axios";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [setting, setSetting] = useState({ email: "", phone: "", address: "" });

  useEffect(() => {
    const fetchSetting = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/settings");
        setSetting(res.data);
      } catch {
        // silent
      }
    };
    fetchSetting();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post("http://localhost:5000/api/contacts", formData);
      setSent(true);
      setFormData({ name: "", phone: "", email: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    } catch {
      alert("Gửi thất bại, vui lòng thử lại.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-banner">
        <div className="contact-banner-bg">
          <img src="/hero-bg.png" alt="" />
          <div className="contact-banner-overlay"></div>
        </div>
        <div className="contact-banner-content">
          <h1>Liên hệ</h1>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-form-section">
          <p className="contact-desc">
            Vui lòng để lại thông tin trong biểu mẫu bên dưới để HN LAND tư vấn chi tiết cho bạn.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label>Họ và tên <span>*</span></label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label>Số điện thoại</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="contact-field">
              <label>Email <span>*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label>Nội dung <span>*</span></label>
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {sent && <div className="contact-success">Gửi liên hệ thành công!</div>}

            <button type="submit" className="contact-submit" disabled={sending}>
              {sending ? "Đang gửi..." : "Gửi liên hệ"}
            </button>
          </form>
        </div>

        <div className="contact-info-section">
          <div className="contact-info-card">
            <div className="contact-info-item">
              <strong>Địa chỉ:</strong>
              <span>{setting.address || "Hà Nội, Việt Nam"}</span>
            </div>
            <div className="contact-info-item">
              <strong>Email:</strong>
              <a href={`mailto:${setting.email}`}>{setting.email || "info@hnland.vn"}</a>
            </div>
            <div className="contact-info-item">
              <strong>Hotline:</strong>
              <a href={`tel:${setting.phone}`}>{setting.phone || "0123 456 789"}</a>
            </div>
          </div>

          <div className="contact-social">
            <a href="#" className="contact-social-fb" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" className="contact-social-yt" aria-label="Youtube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 4-8 4z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
