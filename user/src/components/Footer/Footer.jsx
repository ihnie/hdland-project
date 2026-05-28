import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Footer.css";

const Footer = () => {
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

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col footer-about">
          <div className="footer-logo">
            <img src="/logo.png" alt="HN LAND" />
            <span>HN<strong>LAND</strong></span>
          </div>
          <p>
            HN LAND là đơn vị cho thuê căn hộ mini uy tín tại Hà Nội, cung cấp đa dạng loại phòng
            từ studio đến căn hộ nhiều phòng ngủ với dịch vụ trọn gói, mức giá hợp lý.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="Youtube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 4-8 4z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Liên hệ</h4>
          <ul>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              {setting.email || "info@hnland.vn"}
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {setting.address || "Hà Nội, Việt Nam"}
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              {setting.phone || "0123 456 789"}
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Menu</h4>
          <ul>
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/loai-phong">Loại phòng</Link></li>
            <li><Link to="/bai-viet">Tin tức</Link></li>
            <li><Link to="/lien-he">Liên hệ</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Fanpage</h4>
          <div className="footer-fanpage">
            <a href="#" className="fanpage-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
              <div>
                <strong>HN LAND</strong>
                <span>Trang fanpage</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 HN LAND. Bảo lưu mọi quyền.</p>
      </div>
    </footer>
  );
};

export default Footer;
