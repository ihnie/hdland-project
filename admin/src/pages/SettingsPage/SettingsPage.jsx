import { useState, useEffect } from "react";
import axios from "axios";
import "./SettingsPage.css";

const API_URL = "http://localhost:5000/api";

function SettingsPage() {
  const [form, setForm] = useState({ email: "", phone: "", address: "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    const fetchSetting = async () => {
      try {
        const res = await axios.get(`${API_URL}/settings`);
        setForm({
          email: res.data.email || "",
          phone: res.data.phone || "",
          address: res.data.address || "",
        });
      } catch {
        // silent
      }
    };
    fetchSetting();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`${API_URL}/settings`, form, { headers });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert("Lưu thất bại");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Cài đặt</h1>
      </div>

      <form className="settings-card" onSubmit={handleSubmit}>
        <div className="settings-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Nhập email liên hệ"
          />
        </div>

        <div className="settings-group">
          <label>Số điện thoại</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Nhập số điện thoại"
          />
        </div>

        <div className="settings-group">
          <label>Địa chỉ</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Nhập địa chỉ"
          />
        </div>

        <div className="settings-actions">
          <button type="submit" className="btn-save" disabled={saving}>
            {saving ? "Đang lưu..." : "Lưu cài đặt"}
          </button>
          {saved && <span className="settings-saved">✓ Đã lưu thành công</span>}
        </div>
      </form>
    </div>
  );
}

export default SettingsPage;
