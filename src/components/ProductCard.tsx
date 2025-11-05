
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useProducts } from '../context/ProductContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { deleteProduct } = useProducts();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <h3>{product.ten}</h3>
        <span className="category-badge">{product.danhMuc}</span>
      </div>
      
      <div className="product-info">
        <p className="price">{formatPrice(product.gia)}</p>
        <p className="quantity">Số lượng: {product.soLuong}</p>
        <p className="description">{product.moTa.substring(0, 80)}...</p>
      </div>
      
      <div className="product-actions">
        <Link to={`/products/${product.id}`} className="btn btn-view">
          Xem chi tiết
        </Link>
        <Link to={`/edit/${product.id}`} className="btn btn-edit">
          Sửa
        </Link>
        <button
          onClick={() => deleteProduct(product.id)}
          className="btn btn-delete"
        >
          Xóa
        </button>
      </div>
    </div>
  );
};