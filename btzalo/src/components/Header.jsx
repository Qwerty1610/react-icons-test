import { FiArrowLeft, FiSun, FiLogIn, FiLogOut } from 'react-icons/fi'
import { useState } from 'react'
import { LuLeaf } from "react-icons/lu";
import './Header.css'

export default function Header() {
  const [isDark, setIsDark] = useState(false)

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon"><LuLeaf /></span>
          <span className="logo-text">Plantify</span>
        </div>

        <nav className="nav">
          <a href="#home">Trang chủ</a>
          <a href="#explore">Khám phá</a>
          <a href="#market">Gian hàng</a>
          <a href="#ai-doctor">Bác sĩ AI</a>
          <a href="#knowledge">Độ thị trí thức</a>
          <a href="#blog">Blog</a>
        </nav>

        <div className="header-actions">
          <button
            className="theme-btn"
            onClick={() => setIsDark(!isDark)}
            title="Chế độ sáng/tối"
          >
            <FiSun size={20} />
          </button>
          <a href="#chat" className="chat-btn">Hỏi AI</a>
          <a href="#login" className="login-btn">Đăng nhập</a>
          <button className="signup-btn">Đăng ký</button>
        </div>
      </div>
    </header>
  )
}
