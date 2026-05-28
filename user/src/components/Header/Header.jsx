import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [roomTypes, setRoomTypes] = useState([]);
  const [districts, setDistricts] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rtRes, dRes] = await Promise.all([
          axios.get("http://localhost:5000/api/room-types"),
          axios.get("http://localhost:5000/api/districts"),
        ]);
        setRoomTypes(rtRes.data);
        setDistricts(dRes.data);
      } catch {
        // silent
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className={`header ${isHome ? "header-transparent" : ""}`}>
      <div className="header-container">
        <Link to="/" className="header-logo">
          <img src="/logo.png" alt="HN LAND" />
          <span>HN<strong>LAND</strong></span>
        </Link>

        <button className="header-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`header-nav ${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Trang chủ</Link>
          <div className="header-dropdown">
            <Link to="/loai-phong" className="header-dropdown-toggle">
              Loại phòng
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="header-dropdown-menu">
              {roomTypes.map((rt) => (
                <Link key={rt._id} to={`/loai-phong?category=${rt._id}`} onClick={() => setMenuOpen(false)}>
                  {rt.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="header-dropdown">
            <Link to="/loai-phong" className="header-dropdown-toggle">
              Khu vực
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="header-dropdown-menu">
              {districts.map((d) => (
                <Link key={d._id} to={`/loai-phong?district=${d._id}`} onClick={() => setMenuOpen(false)}>
                  {d.name}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/bai-viet" onClick={() => setMenuOpen(false)}>Tin tức</Link>
          <Link to="/lien-he" onClick={() => setMenuOpen(false)}>Liên hệ</Link>
        </nav>

        <div className="header-actions">
          {user ? (
            <div className="header-user">
              <span className="header-username">{user.username}</span>
              <button className="header-logout" onClick={handleLogout}>Đăng xuất</button>
            </div>
          ) : (
            <Link to="/login" className="header-contact-btn">Đăng nhập</Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
