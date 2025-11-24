import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export default function ProductDetailPage() {
  const { state, remove } = useProducts();
  const { id } = useParams();
  const navigate = useNavigate();
  const product = state.products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="container">
        <p>Sản phẩm không tồn tại.</p>
        <button className="btn" onClick={() => navigate('/')}>Về danh sách</button>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm('Xác nhận xóa sản phẩm?')) {
      remove(product.id);
      navigate('/');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>{product.ten}</h2>
        <div className="text-muted">Danh mục: {product.danhMuc}</div>
        <p>Giá: {product.gia.toLocaleString()}</p>
        <p>Số lượng: {product.soLuong}</p>
        <p>Mô tả: {product.moTa}</p>
        <div style={{ marginTop: 12 }}>
          <button className="btn" onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
          <button className="btn" onClick={() => navigate(-1)} style={{ marginLeft: 8 }}>Quay lại</button>
          <button className="btn" onClick={handleDelete} style={{ marginLeft: 8, color: '#b91c1c' }}>Xóa</button>
        </div>
      </div>
    </div>
  );
}
