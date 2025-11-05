
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ProductForm } from '../components/ProductForm';
import type { Product } from '../types';

export const AddProductPage = () => {
  const { addProduct } = useProducts();

  const handleSubmit = (data: Omit<Product, 'id'>) => {
    addProduct(data);
  };

  return (
    <div className="form-page">
      <div className="form-header">
        <Link to="/" className="btn-back">
          ← Quay lại
        </Link>
        <h1>Thêm sản phẩm mới</h1>
      </div>

      <div className="form-container">
        <ProductForm onSubmit={handleSubmit} isEdit={false} />
      </div>
    </div>
  );
};