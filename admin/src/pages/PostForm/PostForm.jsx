import { useState, useEffect } from "react";
import axios from "axios";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import "./PostForm.css";

const API_URL = "http://localhost:5000/api";

const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    [{ size: ["small", false, "large", "huge"] }],
    ["bold", "italic", "underline", "strike"],
    [{ color: [] }, { background: [] }],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ align: [] }],
    ["blockquote", "code-block"],
    ["link", "image"],
    ["clean"],
  ],
};

const quillFormats = [
  "header", "size",
  "bold", "italic", "underline", "strike",
  "color", "background",
  "list", "bullet",
  "align",
  "blockquote", "code-block",
  "link", "image",
];

function PostForm({ editId, onNavigate }) {
  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };
  const isEdit = !!editId;

  useEffect(() => {
    if (isEdit) {
      const fetchPost = async () => {
        try {
          const res = await axios.get(`${API_URL}/posts/${editId}`, { headers });
          const post = res.data;
          setForm({
            title: post.title || "",
            excerpt: post.excerpt || "",
            content: post.content || "",
          });
          if (post.image) {
            setImagePreview(`http://localhost:5000/uploads/${post.image}`);
          }
        } catch {
          alert("Không tìm thấy bài viết");
          onNavigate("posts-all");
        }
      };
      fetchPost();
    }
  }, [editId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      alert("Vui lòng nhập tiêu đề và nội dung");
      return;
    }

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("excerpt", form.excerpt);
      formData.append("content", form.content);
      if (imageFile) formData.append("image", imageFile);

      if (isEdit) {
        await axios.put(`${API_URL}/posts/${editId}`, formData, {
          headers: { ...headers, "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(`${API_URL}/posts`, formData, {
          headers: { ...headers, "Content-Type": "multipart/form-data" },
        });
      }
      onNavigate("posts-all");
    } catch {
      alert("Lưu bài viết thất bại");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="post-form-page">
      <div className="post-form-header">
        <h1>{isEdit ? "Sửa bài viết" : "Thêm bài viết"}</h1>
        <button className="btn-back" onClick={() => onNavigate("posts-all")}>
          ← Quay lại
        </button>
      </div>

      <form className="post-form-card" onSubmit={handleSubmit}>
        <div className="post-form-group">
          <label>Tiêu đề</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Nhập tiêu đề bài viết"
          />
        </div>

        <div className="post-form-group">
          <label>Tóm tắt</label>
          <textarea
            name="excerpt"
            value={form.excerpt}
            onChange={handleChange}
            placeholder="Nhập tóm tắt ngắn gọn..."
            rows={3}
          />
        </div>

        <div className="post-form-group">
          <label>Ảnh bìa</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && (
            <div className="post-image-preview">
              <img src={imagePreview} alt="Preview" />
            </div>
          )}
        </div>

        <div className="post-form-group post-form-editor">
          <label>Nội dung</label>
          <ReactQuill
            theme="snow"
            value={form.content}
            onChange={(value) => setForm({ ...form, content: value })}
            modules={quillModules}
            formats={quillFormats}
            placeholder="Viết nội dung bài viết..."
          />
        </div>

        <div className="post-form-actions">
          <button type="submit" className="btn-save" disabled={saving}>
            {saving ? "Đang lưu..." : isEdit ? "Cập nhật" : "Đăng bài"}
          </button>
          <button type="button" className="btn-cancel" onClick={() => onNavigate("posts-all")}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostForm;
