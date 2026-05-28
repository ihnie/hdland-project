import { useState, useEffect } from "react";
import axios from "axios";
import "../CategoryPage/CategoryPage.css";

const API_URL = "http://localhost:5000/api";

function DistrictPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_URL}/districts`);
      setItems(res.data);
    } catch {
      // silent
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      if (image) formData.append("image", image);
      await axios.post(`${API_URL}/districts`, formData, {
        headers: { ...headers, "Content-Type": "multipart/form-data" },
      });
      setName("");
      setImage(null);
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id) => {
    if (!editName.trim()) return;
    setError("");
    try {
      const formData = new FormData();
      formData.append("name", editName.trim());
      if (editImage) formData.append("image", editImage);
      await axios.put(`${API_URL}/districts/${id}`, formData, {
        headers: { ...headers, "Content-Type": "multipart/form-data" },
      });
      setEditId(null);
      setEditName("");
      setEditImage(null);
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa?")) return;
    try {
      await axios.delete(`${API_URL}/districts/${id}`, { headers });
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  const startEdit = (item) => {
    setEditId(item._id);
    setEditName(item.name);
    setEditImage(null);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
    setEditImage(null);
  };

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>Quận</h1>
      </div>

      <div className="category-card">
        <form className="category-form" onSubmit={handleCreate} style={{ gap: "8px" }}>
          <input
            type="text"
            placeholder="Nhập tên quận..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            style={{ flex: "0 0 auto", padding: "8px", border: "1px dashed #e2e8f0", borderRadius: "8px", fontSize: "13px" }}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Đang thêm..." : "Thêm mới"}
          </button>
        </form>

        {error && <div className="category-error">{error}</div>}

        <table className="category-table">
          <thead>
            <tr>
              <th width="60">STT</th>
              <th width="80">Hình</th>
              <th>Tên</th>
              <th width="220">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-row">
                  Chưa có dữ liệu
                </td>
              </tr>
            ) : (
              items.map((item, index) => (
                <tr key={item._id}>
                  <td className="center">{index + 1}</td>
                  <td>
                    {item.image ? (
                      <img
                        src={`http://localhost:5000/uploads/${item.image}`}
                        alt={item.name}
                        style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "6px" }}
                      />
                    ) : (
                      <span style={{ color: "#94a3b8", fontSize: "12px" }}>Chưa có</span>
                    )}
                  </td>
                  <td>
                    {editId === item._id ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <input
                          className="edit-input"
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleUpdate(item._id);
                            if (e.key === "Escape") cancelEdit();
                          }}
                          autoFocus
                        />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setEditImage(e.target.files[0])}
                          style={{ fontSize: "12px" }}
                        />
                      </div>
                    ) : (
                      item.name
                    )}
                  </td>
                  <td className="actions">
                    {editId === item._id ? (
                      <>
                        <button className="btn-save" onClick={() => handleUpdate(item._id)}>
                          Lưu
                        </button>
                        <button className="btn-cancel" onClick={cancelEdit}>
                          Hủy
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="btn-edit" onClick={() => startEdit(item)}>
                          Sửa
                        </button>
                        <button className="btn-delete" onClick={() => handleDelete(item._id)}>
                          Xóa
                        </button>
                      </>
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

export default DistrictPage;
