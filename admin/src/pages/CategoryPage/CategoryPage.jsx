import { useState, useEffect } from "react";
import axios from "axios";
import "./CategoryPage.css";

const API_URL = "http://localhost:5000/api";

function CategoryPage({ title, apiEndpoint }) {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_URL}/${apiEndpoint}`);
      setItems(res.data);
    } catch {
      // silent
    }
  };

  useEffect(() => {
    fetchItems();
  }, [apiEndpoint]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setError("");
    try {
      await axios.post(`${API_URL}/${apiEndpoint}`, { name: name.trim() }, { headers });
      setName("");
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
      await axios.put(`${API_URL}/${apiEndpoint}/${id}`, { name: editName.trim() }, { headers });
      setEditId(null);
      setEditName("");
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa?")) return;
    try {
      await axios.delete(`${API_URL}/${apiEndpoint}/${id}`, { headers });
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  const startEdit = (item) => {
    setEditId(item._id);
    setEditName(item.name);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>{title}</h1>
      </div>

      <div className="category-card">
        <form className="category-form" onSubmit={handleCreate}>
          <input
            type="text"
            placeholder={`Nhập tên ${title.toLowerCase()}...`}
            value={name}
            onChange={(e) => setName(e.target.value)}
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
              <th>Tên</th>
              <th width="180">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="3" className="empty-row">
                  Chưa có dữ liệu
                </td>
              </tr>
            ) : (
              items.map((item, index) => (
                <tr key={item._id}>
                  <td className="center">{index + 1}</td>
                  <td>
                    {editId === item._id ? (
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

export default CategoryPage;
