
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Product, ProductFormData, DanhMuc } from '../types';

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: Omit<Product, 'id'> | Product) => void;
  isEdit?: boolean;
}

export const ProductForm = ({ initialData, onSubmit, isEdit = false }: ProductFormProps) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<ProductFormData>({
    ten: initialData?.ten || '',
    danhMuc: initialData?.danhMuc || 'Điện tử',
    gia: initialData?.gia.toString() || '',
    soLuong: initialData?.soLuong.toString() || '',
    moTa: initialData?.moTa || ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ProductFormData, string>>>({});

  const categories: DanhMuc[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ProductFormData, string>> = {};

    if (!formData.ten.trim()) {
      newErrors.ten = 'Tên sản phẩm không được để trống';
    } else if (formData.ten.length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }

    if (!formData.gia) {
      newErrors.gia = 'Giá không được để trống';
    } else if (parseFloat(formData.gia) <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }

    if (!formData.soLuong) {
      newErrors.soLuong = 'Số lượng không được để trống';
    } else if (!Number.isInteger(parseFloat(formData.soLuong)) || parseFloat(formData.soLuong) <= 0) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }

    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    const productData = {
      ten: formData.ten,
      danhMuc: formData.danhMuc,
      gia: parseFloat(formData.gia),
      soLuong: parseInt(formData.soLuong),
      moTa: formData.moTa
    };

    if (isEdit && initialData) {
      onSubmit({ ...productData, id: initialData.id });
    } else {
      onSubmit(productData);
    }

    navigate('/');
  };

  const handleChange = (field: keyof ProductFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-group">
        <label htmlFor="ten">Tên sản phẩm *</label>
        <input
          type="text"
          id="ten"
          value={formData.ten}
          onChange={(e) => handleChange('ten', e.target.value)}
          className={errors.ten ? 'error' : ''}
        />
        {errors.ten && <span className="error-message">{errors.ten}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="danhMuc">Danh mục *</label>
        <select
          id="danhMuc"
          value={formData.danhMuc}
          onChange={(e) => handleChange('danhMuc', e.target.value)}
          className={errors.danhMuc ? 'error' : ''}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.danhMuc && <span className="error-message">{errors.danhMuc}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="gia">Giá (VNĐ) *</label>
          <input
            type="number"
            id="gia"
            value={formData.gia}
            onChange={(e) => handleChange('gia', e.target.value)}
            className={errors.gia ? 'error' : ''}
          />
          {errors.gia && <span className="error-message">{errors.gia}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="soLuong">Số lượng *</label>
          <input
            type="number"
            id="soLuong"
            value={formData.soLuong}
            onChange={(e) => handleChange('soLuong', e.target.value)}
            className={errors.soLuong ? 'error' : ''}
          />
          {errors.soLuong && <span className="error-message">{errors.soLuong}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="moTa">Mô tả</label>
        <textarea
          id="moTa"
          value={formData.moTa}
          onChange={(e) => handleChange('moTa', e.target.value)}
          rows={4}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEdit ? 'Cập nhật' : 'Thêm sản phẩm'}
        </button>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="btn btn-secondary"
        >
          Hủy
        </button>
      </div>
    </form>
  );
};