import { useState, useEffect } from "react";
import axios from "axios";
import "./RoomList.css";

const API_URL = "http://localhost:5000/api";

function RoomList({ onNavigate }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchRooms = async () => {
    try {
      const res = await axios.get(`${API_URL}/properties?all=true`, { headers });
      setRooms(res.data.properties || []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa phòng này?")) return;
    try {
      await axios.delete(`${API_URL}/properties/${id}`, { headers });
      fetchRooms();
    } catch {
      alert("Xóa thất bại");
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`${API_URL}/properties/${id}/approve`, {}, { headers });
      fetchRooms();
    } catch {
      alert("Duyệt thất bại");
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`${API_URL}/properties/${id}/reject`, {}, { headers });
      fetchRooms();
    } catch {
      alert("Từ chối thất bại");
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN").format(price) + " đ";
  };

  const getApprovalBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="badge badge-yellow">Chờ duyệt</span>;
      case "approved":
        return <span className="badge badge-green">Đã duyệt</span>;
      case "rejected":
        return <span className="badge badge-red">Từ chối</span>;
      default:
        return <span className="badge badge-green">Đã duyệt</span>;
    }
  };

  if (loading) {
    return (
      <div className="room-list-page">
        <div className="room-list-header">
          <h1>Phòng cho thuê</h1>
        </div>
        <div className="loading-text">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="room-list-page">
      <div className="room-list-header">
        <h1>Phòng cho thuê</h1>
        <button className="btn-create" onClick={() => onNavigate("rooms-create")}>
          + Thêm phòng mới
        </button>
      </div>

      <div className="room-list-card">
        <table className="room-table">
          <thead>
            <tr>
              <th width="50">STT</th>
              <th>Tên phòng</th>
              <th>Loại phòng</th>
              <th>Giá</th>
              <th>Người đăng</th>
              <th>Duyệt</th>
              <th>Trạng thái</th>
              <th width="200">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {rooms.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-row">
                  Chưa có phòng nào
                </td>
              </tr>
            ) : (
              rooms.map((room, index) => (
                <tr key={room._id}>
                  <td className="center">{index + 1}</td>
                  <td className="room-name">{room.title}</td>
                  <td>{room.roomType?.name || "—"}</td>
                  <td className="price">{formatPrice(room.price)}</td>
                  <td>{room.postedBy?.username || "Admin"}</td>
                  <td>{getApprovalBadge(room.approvalStatus)}</td>
                  <td>
                    <span className={`badge ${room.status === "available" ? "badge-green" : "badge-gray"}`}>
                      {room.status === "available" ? "Còn trống" : "Đã thuê"}
                    </span>
                  </td>
                  <td className="actions">
                    <button
                      className="btn-icon btn-preview"
                      title="Xem"
                      onClick={() => window.open(`http://localhost:5173/property/${room._id}`, "_blank")}
                    >
                      👁
                    </button>
                    {room.approvalStatus === "pending" && (
                      <>
                        <button
                          className="btn-icon btn-approve"
                          title="Duyệt"
                          onClick={() => handleApprove(room._id)}
                        >
                          ✓
                        </button>
                        <button
                          className="btn-icon btn-reject"
                          title="Từ chối"
                          onClick={() => handleReject(room._id)}
                        >
                          ✗
                        </button>
                      </>
                    )}
                    <button
                      className="btn-edit"
                      onClick={() => onNavigate("rooms-edit", room._id)}
                    >
                      Sửa
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(room._id)}
                    >
                      Xóa
                    </button>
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

export default RoomList;
