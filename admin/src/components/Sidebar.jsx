import { useState } from "react";
import "./Sidebar.css";

const menuItems = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    key: "rooms",
    label: "Phòng cho thuê",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 9.5L12 4L21 9.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 21V13H15V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    children: [
      { key: "rooms-all", label: "Tất cả" },
      { key: "rooms-create", label: "Thêm mới" },
    ],
  },
  {
    key: "room-types",
    label: "Loại phòng",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 4H10V10H4V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M14 4H20V10H14V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M4 14H10V20H4V14Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M17 14V20M14 17H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "areas",
    label: "Khu vực",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    key: "districts",
    label: "Quận",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 21H21M5 21V7L13 3V21M13 7H19V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 9H9.01M9 13H9.01M9 17H9.01M17 11H17.01M17 15H17.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "amenities",
    label: "Tiện ích",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    key: "posts",
    label: "Bài viết",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 4H20V20H4V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M8 8H16M8 12H16M8 16H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    children: [
      { key: "posts-all", label: "Tất cả" },
      { key: "posts-create", label: "Thêm mới" },
    ],
  },
  {
    key: "users",
    label: "Người dùng",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 21C20 17.134 16.4183 14 12 14C7.58172 14 4 17.134 4 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "contacts",
    label: "Liên hệ",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M21 5H3V19H21V5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M3 5L12 13L21 5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: "settings",
    label: "Cài đặt",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M19.4 15C19.1277 15.6171 19.2583 16.3378 19.73 16.82L19.79 16.88C20.1656 17.2551 20.3766 17.7642 20.3766 18.295C20.3766 18.8258 20.1656 19.3349 19.79 19.71C19.4149 20.0856 18.9058 20.2966 18.375 20.2966C17.8442 20.2966 17.3351 20.0856 16.96 19.71L16.9 19.65C16.4178 19.1783 15.6971 19.0477 15.08 19.32C14.4755 19.5791 14.0826 20.1724 14.08 20.83V21C14.08 22.1046 13.1846 23 12.08 23C10.9754 23 10.08 22.1046 10.08 21V20.91C10.0642 20.2327 9.63587 19.6339 9 19.4C8.38291 19.1277 7.66219 19.2583 7.18 19.73L7.12 19.79C6.74494 20.1656 6.23584 20.3766 5.705 20.3766C5.17416 20.3766 4.66506 20.1656 4.29 19.79C3.91445 19.4149 3.70343 18.9058 3.70343 18.375C3.70343 17.8442 3.91445 17.3351 4.29 16.96L4.35 16.9C4.82167 16.4178 4.95235 15.6971 4.68 15.08C4.42093 14.4755 3.82764 14.0826 3.17 14.08H3C1.89543 14.08 1 13.1846 1 12.08C1 10.9754 1.89543 10.08 3 10.08H3.09C3.76733 10.0642 4.36613 9.63587 4.6 9C4.87235 8.38291 4.74167 7.66219 4.27 7.18L4.21 7.12C3.83445 6.74494 3.62343 6.23584 3.62343 5.705C3.62343 5.17416 3.83445 4.66506 4.21 4.29C4.58506 3.91445 5.09416 3.70343 5.625 3.70343C6.15584 3.70343 6.66494 3.91445 7.04 4.29L7.1 4.35C7.58219 4.82167 8.30291 4.95235 8.92 4.68H9C9.60446 4.42093 9.99738 3.82764 10 3.17V3C10 1.89543 10.8954 1 12 1C13.1046 1 14 1.89543 14 3V3.09C14.0026 3.74764 14.3955 4.34093 15 4.6C15.6171 4.87235 16.3378 4.74167 16.82 4.27L16.88 4.21C17.2551 3.83445 17.7642 3.62343 18.295 3.62343C18.8258 3.62343 19.3349 3.83445 19.71 4.21C20.0856 4.58506 20.2966 5.09416 20.2966 5.625C20.2966 6.15584 20.0856 6.66494 19.71 7.04L19.65 7.1C19.1783 7.58219 19.0477 8.30291 19.32 8.92V9C19.5791 9.60446 20.1724 9.99738 20.83 10H21C22.1046 10 23 10.8954 23 12C23 13.1046 22.1046 14 21 14H20.91C20.2524 14.0026 19.6591 14.3955 19.4 15Z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

function Sidebar({ activeKey, onMenuClick, onLogout }) {
  const [expandedKeys, setExpandedKeys] = useState([]);

  const toggleExpand = (key) => {
    setExpandedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleItemClick = (item) => {
    if (item.children) {
      toggleExpand(item.key);
    } else {
      onMenuClick(item.key);
    }
  };

  // Highlight parent if child is active
  const isActive = (item) => {
    if (activeKey === item.key) return true;
    if (item.children) {
      return item.children.some((c) => activeKey === c.key);
    }
    return false;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src="/logo.png" alt="HN LAND" className="sidebar-brand-logo" />
        <span>HN LAND</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div key={item.key} className="sidebar-item-group">
            <button
              className={`sidebar-item ${isActive(item) ? "active" : ""}`}
              onClick={() => handleItemClick(item)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
              {item.children && (
                <svg
                  className={`sidebar-arrow ${expandedKeys.includes(item.key) ? "expanded" : ""}`}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            {item.children && expandedKeys.includes(item.key) && (
              <div className="sidebar-submenu">
                {item.children.map((child) => (
                  <button
                    key={child.key}
                    className={`sidebar-subitem ${activeKey === child.key ? "active" : ""}`}
                    onClick={() => onMenuClick(child.key)}
                  >
                    {child.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <button className="sidebar-logout" onClick={onLogout}>
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M9 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 12H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>Đăng xuất</span>
      </button>
    </aside>
  );
}

export default Sidebar;
