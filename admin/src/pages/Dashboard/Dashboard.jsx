import { useState, useEffect } from "react";
import axios from "axios";
import "./Dashboard.css";

const API_URL = "http://localhost:5000/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalUsers: 0,
    totalPosts: 0,
    totalContacts: 0,
    pendingProperties: 0,
    recentProperties: [],
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get(`${API_URL}/stats`, { headers });
        setStats(res.data);
      } catch {
        // silent
      }
    };
    fetchStats();
  }, []);

  const formatVND = (val) => new Intl.NumberFormat("vi-VN").format(val) + " đ";

  const statCards = [
    {
      label: "Bất động sản",
      value: stats.totalProperties,
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M3 9.5L12 4L21 9.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9 21V13H15V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      color: "#3b82f6",
      bg: "#eff6ff",
    },
    {
      label: "Người dùng",
      value: stats.totalUsers,
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 21C20 17.134 16.4183 14 12 14C7.58172 14 4 17.134 4 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      color: "#f59e0b",
      bg: "#fffbeb",
    },
    {
      label: "Bài viết",
      value: stats.totalPosts,
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 4H20V20H4V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8 8H16M8 12H16M8 16H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      color: "#10b981",
      bg: "#ecfdf5",
    },
    {
      label: "Chờ duyệt",
      value: stats.pendingProperties,
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
          <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      color: "#ef4444",
      bg: "#fef2f2",
    },
  ];

  const getApprovalBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="dash-badge yellow">Chờ duyệt</span>;
      case "approved":
        return <span className="dash-badge green">Đã duyệt</span>;
      case "rejected":
        return <span className="dash-badge red">Từ chối</span>;
      default:
        return <span className="dash-badge green">Đã duyệt</span>;
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-title">
        <h1>Dashboard</h1>
        <p>Tổng quan hệ thống</p>
      </div>

      <div className="stats-grid">
        {statCards.map((card) => (
          <div key={card.label} className="stat-card">
            <div className="stat-info">
              <span className="stat-label">{card.label}</span>
              <span className="stat-value">{card.value}</span>
            </div>
            <div className="stat-icon" style={{ color: card.color, background: card.bg }}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Bất động sản gần đây</h3>
          </div>
          <div className="card-body">
            {stats.recentProperties.length === 0 ? (
              <div className="card-empty">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 9.5L12 4L21 9.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <p>Chưa có dữ liệu</p>
              </div>
            ) : (
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Tên</th>
                    <th>Loại phòng</th>
                    <th>Giá</th>
                    <th>Người đăng</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentProperties.map((p) => (
                    <tr key={p._id}>
                      <td className="dash-name">{p.title}</td>
                      <td>{p.roomType?.name || "—"}</td>
                      <td className="dash-price">{formatVND(p.price)}</td>
                      <td>{p.postedBy?.username || "Admin"}</td>
                      <td>{getApprovalBadge(p.approvalStatus)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Thống kê nhanh</h3>
          </div>
          <div className="card-body">
            <div className="quick-stat-row">
              <span>Bất động sản đang hoạt động</span>
              <span className="quick-stat-value blue">{stats.totalProperties}</span>
            </div>
            <div className="quick-stat-row">
              <span>Bài viết đã đăng</span>
              <span className="quick-stat-value green">{stats.totalPosts}</span>
            </div>
            <div className="quick-stat-row">
              <span>Người dùng đăng ký</span>
              <span className="quick-stat-value orange">{stats.totalUsers}</span>
            </div>
            <div className="quick-stat-row">
              <span>Liên hệ nhận được</span>
              <span className="quick-stat-value red">{stats.totalContacts}</span>
            </div>
            <div className="quick-stat-row">
              <span>Bài chờ duyệt</span>
              <span className="quick-stat-value red">{stats.pendingProperties}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
