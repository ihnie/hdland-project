import { useState, useEffect } from "react";
import axios from "axios";
import "../RoomList/RoomList.css";

const API_URL = "http://localhost:5000/api";

function UserPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchUsers = async () => {
    try {
      setError("");
      const res = await axios.get(`${API_URL}/users`, { headers });
      setUsers(res.data || []);
    } catch (err) {
      const msg = err.response?.data?.message || "Không thể tải danh sách người dùng";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa người dùng này?")) return;
    try {
      await axios.delete(`${API_URL}/users/${id}`, { headers });
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Xóa thất bại");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("vi-VN");
  };

  if (loading) {
    return (
      <div className="room-list-page">
        <div className="room-list-header">
          <h1>Người dùng</h1>
        </div>
        <div className="loading-text">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="room-list-page">
      <div className="room-list-header">
        <h1>Người dùng</h1>
        <span style={{ fontSize: 13, color: "#94a3b8" }}>{users.length} tài khoản</span>
      </div>

      {error && (
        <div style={{ padding: "12px 16px", marginBottom: 16, background: "#fef2f2", color: "#dc2626", borderRadius: 8, fontSize: 14 }}>
          {error}
        </div>
      )}

      <div className="room-list-card">
        <table className="room-table">
          <thead>
            <tr>
              <th width="50">STT</th>
              <th>Tên đăng nhập</th>
              <th>Email</th>
              <th width="100">Vai trò</th>
              <th width="120">Ngày tạo</th>
              <th width="100">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-row">
                  Chưa có người dùng nào
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user._id}>
                  <td className="center">{index + 1}</td>
                  <td className="room-name">{user.username}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge ${user.role === "admin" ? "badge-blue" : "badge-green"}`}>
                      {user.role === "admin" ? "Admin" : "User"}
                    </span>
                  </td>
                  <td className="center">{formatDate(user.createdAt)}</td>
                  <td className="actions">
                    {user.role !== "admin" ? (
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(user._id)}
                      >
                        Xóa
                      </button>
                    ) : (
                      <span style={{ fontSize: 12, color: "#94a3b8" }}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserPage;
