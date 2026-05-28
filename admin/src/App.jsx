import { useState, useEffect } from "react";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import CategoryPage from "./pages/CategoryPage/CategoryPage";
import DistrictPage from "./pages/DistrictPage/DistrictPage";
import RoomList from "./pages/RoomList/RoomList";
import RoomForm from "./pages/RoomForm/RoomForm";
import PostList from "./pages/PostList/PostList";
import PostForm from "./pages/PostForm/PostForm";
import ContactPage from "./pages/ContactPage/ContactPage";
import UserPage from "./pages/UserPage/UserPage";
import SettingsPage from "./pages/SettingsPage/SettingsPage";
import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [editRoomId, setEditRoomId] = useState(null);
  const [editPostId, setEditPostId] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setToast("Đăng nhập thành công");
    setTimeout(() => setToast(""), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setActiveMenu("dashboard");
  };

  const handleNavigate = (key, id) => {
    if (key === "rooms-edit") {
      setEditRoomId(id);
      setActiveMenu("rooms-edit");
    } else if (key === "posts-edit") {
      setEditPostId(id);
      setActiveMenu("posts-edit");
    } else {
      setEditRoomId(null);
      setEditPostId(null);
      setActiveMenu(key);
    }
  };

  const renderContent = () => {
    switch (activeMenu) {
      case "dashboard":
        return <Dashboard />;
      case "room-types":
        return <CategoryPage title="Loại phòng" apiEndpoint="room-types" />;
      case "areas":
        return <CategoryPage title="Khu vực" apiEndpoint="areas" />;
      case "amenities":
        return <CategoryPage title="Tiện ích" apiEndpoint="amenities" />;
      case "districts":
        return <DistrictPage />;
      case "rooms-all":
        return <RoomList onNavigate={handleNavigate} />;
      case "rooms-create":
        return <RoomForm onNavigate={handleNavigate} />;
      case "rooms-edit":
        return <RoomForm editId={editRoomId} onNavigate={handleNavigate} />;
      case "posts-all":
        return <PostList onNavigate={handleNavigate} />;
      case "posts-create":
        return <PostForm onNavigate={handleNavigate} />;
      case "posts-edit":
        return <PostForm editId={editPostId} onNavigate={handleNavigate} />;
      case "contacts":
        return <ContactPage />;
      case "users":
        return <UserPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return (
          <div className="page-placeholder">
            <h1>Đang phát triển</h1>
            <p>Trang này đang được xây dựng</p>
          </div>
        );
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="admin-layout">
      <Sidebar
        activeKey={activeMenu}
        onMenuClick={handleNavigate}
        onLogout={handleLogout}
      />
      <main className="admin-main">
        {toast && (
          <div className="toast-success">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {toast}
          </div>
        )}
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
