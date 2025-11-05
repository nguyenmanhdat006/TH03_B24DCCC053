
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, deleteProduct } = useProducts();

  const product = getProductById(Number(id));

  if (!product) {
    return (
      <div className="not-found">
        <h2>Không tìm thấy sản phẩm</h2>
        <Link to="/" className="btn btn-primary">
          Quay về trang chủ
        </Link>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleDelete = () => {
    deleteProduct(product.id);
    navigate('/');
  };

  return (
    <div className="detail-page">
      <div className="detail-header">
        <Link to="/" className="btn-back">
          ← Quay lại
        </Link>
        <h1>Chi tiết sản phẩm</h1>
      </div>

      <div className="detail-content">
        <div className="detail-card">
          <div className="detail-header-info">
            <h2>{product.ten}</h2>
            <span className="category-badge">{product.danhMuc}</span>
          </div>

          <div className="detail-info">
            <div className="info-row">
              <span className="label">Mã sản phẩm:</span>
              <span className="value">#{product.id}</span>
            </div>

            <div className="info-row">
              <span className="label">Giá:</span>
              <span className="value price">{formatPrice(product.gia)}</span>
            </div>

            <div className="info-row">
              <span className="label">Số lượng trong kho:</span>
              <span className="value">{product.soLuong} sản phẩm</span>
            </div>

            <div className="info-row">
              <span className="label">Danh mục:</span>
              <span className="value">{product.danhMuc}</span>
            </div>
          </div>

          <div className="detail-description">
            <h3>Mô tả sản phẩm</h3>
            <p>{product.moTa}</p>
          </div>

          <div className="detail-actions">
            <Link to={`/edit/${product.id}`} className="btn btn-primary">
              Chỉnh sửa
            </Link>
            <button onClick={handleDelete} className="btn btn-delete">
              Xóa sản phẩm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};