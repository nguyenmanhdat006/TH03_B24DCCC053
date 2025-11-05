
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ProductForm } from '../components/ProductForm';
import type { Product } from '../types';

export const EditProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById, updateProduct } = useProducts();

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

  const handleSubmit = (data: Product | Omit<Product, 'id'>) => {
    // ensure we always pass a full Product (with id) to updateProduct
    const updated: Product =
      'id' in data ? (data as Product) : ({ ...product, ...(data as Omit<Product, 'id'>) } as Product);
    updateProduct(updated);
  };

  return (
    <div className="form-page">
      <div className="form-header">
        <Link to="/" className="btn-back">
          ← Quay lại
        </Link>
        <h1>Chỉnh sửa sản phẩm</h1>
      </div>

      <div className="form-container">
        <ProductForm
          initialData={product}
          onSubmit={handleSubmit}
          isEdit={true}
        />
      </div>
    </div>
  );
};