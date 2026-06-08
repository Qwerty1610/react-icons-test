import {
  FiArrowLeft,
  FiDroplet,
  FiSun,
  FiThermometer,
  FiWind,
} from 'react-icons/fi'
import './PlantDetail.css'

export default function PlantDetail() {
  return (
    <div className="plant-detail">
      <button className="back-btn">
        <FiArrowLeft size={24} />
        <span>Quay lại</span>
      </button>

      <div className="detail-container">
        <div className="plant-image">
          <img
            src="https://media.istockphoto.com/id/1372896722/photo/potted-banana-plant-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=bioeNAo7zEqALK6jvyGlxeP_Y7h6j0QjuWbwY4E_eP8="
            alt="Monstera Deliciosa"
          />
        </div>

        <div className="plant-info">
          <span className="plant-category">Dễ</span>
          <h1>Monstera Deliciosa</h1>
          <p className="plant-scientific">Monstera deliciosa</p>

          <div className="plant-tags">
            <span className="tag">Cây Monstera</span>
            <span className="tag">Trầu Bà Lá Xẻ</span>
          </div>

          <p className="plant-description">
            Monstera Deliciosa là loại cây cảnh nội thất phổ biến với là xẻ độc
            đáo. Cây dễ trồng, thích hợp cho người mới bắt đầu và có khả năng
            thanh lọc không khí tốt.
          </p>

          <div className="care-grid">
            <div className="care-card">
              <div className="care-icon water">
                <FiDroplet size={32} />
              </div>
              <div className="care-content">
                <p className="care-label">Tưới nước</p>
                <p className="care-value">7-10 ngày/lần</p>
              </div>
            </div>

            <div className="care-card">
              <div className="care-icon sunlight">
                <FiSun size={32} />
              </div>
              <div className="care-content">
                <p className="care-label">Ánh sáng</p>
                <p className="care-value">Ánh sáng gián tiếp</p>
              </div>
            </div>

            <div className="care-card">
              <div className="care-icon temperature">
                <FiThermometer size={32} />
              </div>
              <div className="care-content">
                <p className="care-label">Nhiệt độ</p>
                <p className="care-value">21-25°C</p>
              </div>
            </div>

            <div className="care-card">
              <div className="care-icon humidity">
                <FiWind size={32} />
              </div>
              <div className="care-content">
                <p className="care-label">Độ ẩm</p>
                <p className="care-value">60-80%</p>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn-secondary">Xem thêm</button>
            <button className="btn-primary">🛒 Mua ngay</button>
          </div>
        </div>
      </div>

      <button className="floating-btn">🌱</button>
    </div>
  )
}
