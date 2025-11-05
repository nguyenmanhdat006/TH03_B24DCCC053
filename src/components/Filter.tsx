
import type { DanhMuc } from '../types';

interface FilterProps {
  category: DanhMuc | '';
  minPrice: string;
  maxPrice: string;
  onCategoryChange: (value: DanhMuc | '') => void;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
}

export const Filter = ({
  category,
  minPrice,
  maxPrice,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange
}: FilterProps) => {
  const categories: (DanhMuc | '')[] = ['', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

  return (
    <div className="filter-container">
      <div className="filter-group">
        <label>Danh mục:</label>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as DanhMuc | '')}
          className="filter-select"
        >
          <option value="">Tất cả</option>
          {categories.slice(1).map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Giá từ:</label>
        <input
          type="number"
          placeholder="Giá thấp nhất"
          value={minPrice}
          onChange={(e) => onMinPriceChange(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label>Đến:</label>
        <input
          type="number"
          placeholder="Giá cao nhất"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
          className="filter-input"
        />
      </div>
    </div>
  );
};