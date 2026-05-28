import { useState, useEffect } from "react";
import axios from "axios";
import "./ContactPage.css";

const API_URL = "http://localhost:5000/api";

function ContactPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchContacts = async () => {
    try {
      const res = await axios.get(`${API_URL}/contacts`, { headers });
      setContacts(res.data || []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleView = async (id) => {
    try {
      const res = await axios.get(`${API_URL}/contacts/${id}`, { headers });
      setSelected(res.data);
      // Cập nhật isRead trong list
      setContacts((prev) =>
        prev.map((c) => (c._id === id ? { ...c, isRead: true } : c))
      );
    } catch {
      alert("Không tìm thấy liên hệ");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa liên hệ này?")) return;
    try {
      await axios.delete(`${API_URL}/contacts/${id}`, { headers });
      setContacts((prev) => prev.filter((c) => c._id !== id));
      if (selected?._id === id) setSelected(null);
    } catch {
      alert("Xóa thất bại");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("vi-VN");
  };

  if (loading) {
    return (
      <div className="contact-admin-page">
        <div className="contact-admin-header">
          <h1>Liên hệ</h1>
        </div>
        <div className="loading-text">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="contact-admin-page">
      <div className="contact-admin-header">
        <h1>Liên hệ</h1>
        <span className="contact-admin-count">{contacts.length} liên hệ</span>
      </div>

      <div className="contact-admin-layout">
        {/* Danh sách */}
        <div className="contact-admin-list">
          {contacts.length === 0 ? (
            <div className="contact-admin-empty">Chưa có liên hệ nào</div>
          ) : (
            contacts.map((c) => (
              <div
                key={c._id}
                className={`contact-admin-item ${selected?._id === c._id ? "active" : ""} ${!c.isRead ? "unread" : ""}`}
                onClick={() => handleView(c._id)}
              >
                <div className="contact-admin-item-top">
                  <span className="contact-admin-item-name">
                    {!c.isRead && <span className="contact-admin-dot"></span>}
                    {c.name}
                  </span>
                  <span className="contact-admin-item-date">{formatDate(c.createdAt)}</span>
                </div>
                <p className="contact-admin-item-email">{c.email}</p>
                <p className="contact-admin-item-msg">{c.message}</p>
              </div>
            ))
          )}
        </div>

        {/* Chi tiết */}
        <div className="contact-admin-detail">
          {selected ? (
            <div className="contact-admin-detail-card">
              <div className="contact-admin-detail-header">
                <h2>{selected.name}</h2>
                <button className="btn-delete-contact" onClick={() => handleDelete(selected._id)}>
                  Xóa
                </button>
              </div>
              <div className="contact-admin-detail-meta">
                <div className="contact-admin-detail-row">
                  <span className="contact-admin-label">Email:</span>
                  <span>{selected.email}</span>
                </div>
                {selected.phone && (
                  <div className="contact-admin-detail-row">
                    <span className="contact-admin-label">SĐT:</span>
                    <span>{selected.phone}</span>
                  </div>
                )}
                <div className="contact-admin-detail-row">
                  <span className="contact-admin-label">Ngày gửi:</span>
                  <span>{formatDate(selected.createdAt)}</span>
                </div>
              </div>
              <div className="contact-admin-detail-body">
                <h3>Nội dung</h3>
                <p>{selected.message}</p>
              </div>
            </div>
          ) : (
            <div className="contact-admin-detail-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.5">
                <path d="M21 5H3V19H21V5Z" strokeLinejoin="round" />
                <path d="M3 5L12 13L21 5" strokeLinejoin="round" />
              </svg>
              <p>Chọn một liên hệ để xem chi tiết</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
