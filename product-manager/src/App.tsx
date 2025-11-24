
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import Header from './components/Header';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductFormPage from './pages/ProductFormPage';

export default function App() {
  return (
    <BrowserRouter>
      <ProductProvider>
        <Header />
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/add" element={<ProductFormPage mode="add" />} />
          <Route path="/edit/:id" element={<ProductFormPage mode="edit" />} />
          <Route path="*" element={<div className="container"><p>404 - Không tìm thấy</p></div>} />
        </Routes>
      </ProductProvider>
    </BrowserRouter>
  );
}
