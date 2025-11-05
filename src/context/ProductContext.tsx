
import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { Product, ProductState, ProductAction } from '../types';

// Dữ liệu mẫu
const initialProducts: Product[] = [
  {
    id: 1,
    ten: 'iPhone 15 Pro',
    danhMuc: 'Điện tử',
    gia: 25000000,
    soLuong: 10,
    moTa: 'Điện thoại thông minh cao cấp với chip A17 Pro, camera 48MP'
  },
  {
    id: 2,
    ten: 'Áo Thun Nam',
    danhMuc: 'Quần áo',
    gia: 150000,
    soLuong: 50,
    moTa: 'Áo thun cotton 100%, form rộng thoải mái'
  },
  {
    id: 3,
    ten: 'Samsung Galaxy S24',
    danhMuc: 'Điện tử',
    gia: 22000000,
    soLuong: 15,
    moTa: 'Smartphone Android flagship với AI thông minh'
  },
  {
    id: 4,
    ten: 'Bánh mì sandwich',
    danhMuc: 'Đồ ăn',
    gia: 35000,
    soLuong: 100,
    moTa: 'Bánh mì thịt nguội, phomai, rau xà lách tươi'
  },
  {
    id: 5,
    ten: 'Quần Jean Nam',
    danhMuc: 'Quần áo',
    gia: 450000,
    soLuong: 30,
    moTa: 'Quần jean denim cao cấp, form slim fit'
  },
  {
    id: 6,
    ten: 'Sách Đắc Nhân Tâm',
    danhMuc: 'Sách',
    gia: 85000,
    soLuong: 200,
    moTa: 'Cuốn sách kỹ năng sống kinh điển của Dale Carnegie'
  },
  {
    id: 7,
    ten: 'Laptop Dell XPS 15',
    danhMuc: 'Điện tử',
    gia: 35000000,
    soLuong: 8,
    moTa: 'Laptop cao cấp cho designer và developer'
  },
  {
    id: 8,
    ten: 'Combo Cơm Gà',
    danhMuc: 'Đồ ăn',
    gia: 45000,
    soLuong: 80,
    moTa: 'Cơm gà xối mỡ kèm rau củ và nước sốt đặc biệt'
  },
  {
    id: 9,
    ten: 'Sách Toán Cao Cấp',
    danhMuc: 'Sách',
    gia: 120000,
    soLuong: 40,
    moTa: 'Giáo trình toán cao cấp dành cho sinh viên đại học'
  },
  {
    id: 10,
    ten: 'Tai nghe AirPods Pro',
    danhMuc: 'Điện tử',
    gia: 6000000,
    soLuong: 25,
    moTa: 'Tai nghe không dây với chống ồn chủ động'
  },
  {
    id: 11,
    ten: 'Áo Khoác Hoodie',
    danhMuc: 'Quần áo',
    gia: 350000,
    soLuong: 40,
    moTa: 'Áo hoodie nỉ bông, giữ ấm tốt cho mùa đông'
  },
  {
    id: 12,
    ten: 'Pizza Hải Sản',
    danhMuc: 'Đồ ăn',
    gia: 199000,
    soLuong: 60,
    moTa: 'Pizza size L với hải sản tươi ngon, phô mai thơm béo'
  }
];

const initialState: ProductState = {
  products: initialProducts
};

// Reducer function
const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload]
      };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        )
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload)
      };
    case 'SET_PRODUCTS':
      return {
        ...state,
        products: action.payload
      };
    default:
      return state;
  }
};

// Context type
interface ProductContextType {
  state: ProductState;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Provider component
export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Math.max(0, ...state.products.map(p => p.id)) + 1
    };
    dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
  };

  const updateProduct = (product: Product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product });
  };

  const deleteProduct = (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
    }
  };

  const getProductById = (id: number): Product | undefined => {
    return state.products.find(p => p.id === id);
  };

  return (
    <ProductContext.Provider
      value={{
        state,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

// Custom hook
export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};