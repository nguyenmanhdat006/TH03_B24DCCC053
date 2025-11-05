// src/pages/HomePage.tsx

import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { Filter } from '../components/Filter';
import { Pagination } from '../components/Pagination';
import type { DanhMuc, FilterOptions } from '../types';

export const HomePage = () => {
  const { state } = useProducts();
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterOptions>({
    searchTerm: '',
    category: '',
    minPrice: '',
    maxPrice: ''
  });

  const itemsPerPage = 6;

  const filteredProducts = useMemo(() => {
    return state.products.filter(product => {
      const matchesSearch = product.ten
        .toLowerCase()
        .includes(filters.searchTerm.toLowerCase());

      
      const matchesCategory = !filters.category || product.danhMuc === filters.category;

      
      const minPrice = filters.minPrice ? parseFloat(filters.minPrice) : 0;
      const maxPrice = filters.maxPrice ? parseFloat(filters.maxPrice) : Infinity;
      const matchesPrice = product.gia >= minPrice && product.gia <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [state.products, filters]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (newFilters: Partial<FilterOptions>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  };

  return (
    <div className="home-page">
      <header className="page-header">
        <h1>Quản lý sản phẩm</h1>
        <Link to="/add" className="btn btn-primary">
          + Thêm sản phẩm mới
        </Link>
      </header>

      <div className="search-filter-section">
        <SearchBar
          searchTerm={filters.searchTerm}
          onSearchChange={(value) => handleFilterChange({ searchTerm: value })}
        />
        <Filter
          category={filters.category}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onCategoryChange={(value) => handleFilterChange({ category: value })}
          onMinPriceChange={(value) => handleFilterChange({ minPrice: value })}
          onMaxPriceChange={(value) => handleFilterChange({ maxPrice: value })}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <p>Không tìm thấy sản phẩm nào</p>
        </div>
      ) : (
        <>
          <div className="products-grid">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredProducts.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};