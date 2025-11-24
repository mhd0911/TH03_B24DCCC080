import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import { Category, Product } from '../types';

export default function ProductFormPage({ mode }: { mode: 'add' | 'edit' }) {
  const { state, add, update } = useProducts();
  const navigate = useNavigate();
  const { id } = useParams();

  const editing = mode === 'edit';
  const editingProduct = editing ? state.products.find(p => p.id === Number(id)) : undefined;

  const handleSubmit = (payload: any) => {
    if (editing && editingProduct) {
      // payload is Omit<Product,'id'>; merge id
      const updated: Product = { ...editingProduct, ...payload };
      update(updated);
      navigate(`/products/${updated.id}`);
    } else {
      add(payload);
      navigate('/');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>{editing ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm'}</h2>
        <ProductForm initial={editingProduct} onSubmit={handleSubmit} mode={mode} />
      </div>
    </div>
  );
}
