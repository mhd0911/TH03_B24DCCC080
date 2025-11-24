import React from 'react';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export default function ProductCard({ p }: { p: Product }) {
  const nav = useNavigate();
  const { remove } = useProducts();

  const handleDelete = () => {
    if (confirm(`Xác nhận xóa sản phẩm "${p.ten}" ?`)) {
      remove(p.id);
    }
  };

  return (
    <div className="card">
      <div>
        <h3 style={{ margin: 0 }}>{p.ten}</h3>
        <div className="text-muted small">{p.danhMuc} • Giá: {p.gia.toLocaleString()} • SL: {p.soLuong}</div>
        <p className="small" style={{ marginTop: 8 }}>{p.moTa}</p>
      </div>

      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <button className="btn" onClick={() => nav(`/products/${p.id}`)}>Chi tiết</button>
        <button className="btn" onClick={() => nav(`/edit/${p.id}`)}>Sửa</button>
        <button className="btn" onClick={handleDelete} style={{ color: '#b91c1c', borderColor: '#fca5a5' }}>Xóa</button>
      </div>
    </div>
  );
}
