import React, { useEffect, useState } from 'react';
import { Category, Product } from '../types';

type Props = {
  initial?: Partial<Product>;
  onSubmit: (payload: Omit<Product, 'id'> | Product) => void;
  mode: 'add' | 'edit';
};

export default function ProductForm({ initial, onSubmit, mode }: Props) {
  const [ten, setTen] = useState(initial?.ten ?? '');
  const [danhMuc, setDanhMuc] = useState<Category | ''>((initial?.danhMuc as Category) ?? '');
  const [gia, setGia] = useState<number>(initial?.gia ?? 0);
  const [soLuong, setSoLuong] = useState<number>(initial?.soLuong ?? 0);
  const [moTa, setMoTa] = useState<string>(initial?.moTa ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initial) {
      setTen(initial.ten ?? '');
      setDanhMuc((initial.danhMuc as Category) ?? '');
      setGia(initial.gia ?? 0);
      setSoLuong(initial.soLuong ?? 0);
      setMoTa(initial.moTa ?? '');
    }
  }, [initial]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!ten || ten.trim().length < 3) e.ten = 'Tên sản phẩm bắt buộc, tối thiểu 3 ký tự';
    if (!danhMuc) e.danhMuc = 'Danh mục bắt buộc';
    if (isNaN(gia) || gia <= 0) e.gia = 'Giá phải là số dương';
    if (!Number.isInteger(Number(soLuong)) || soLuong < 0) e.soLuong = 'Số lượng phải là số nguyên (>=0)';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev?: React.FormEvent) => {
    ev?.preventDefault();
    if (!validate()) return;
    const payload: any = { ten: ten.trim(), danhMuc: danhMuc as Category, gia: Number(gia), soLuong: Number(soLuong), moTa };
    // if edit and id present in initial, caller will handle id
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 700 }}>
      <div style={{ marginBottom: 8 }}>
        <label>Tên sản phẩm</label>
        <input className="input" value={ten} onChange={e => setTen(e.target.value)} />
        {errors.ten && <div style={{ color: '#b91c1c' }}>{errors.ten}</div>}
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>Danh mục</label>
        <select className="input" value={danhMuc} onChange={e => setDanhMuc(e.target.value as Category)}>
          <option value="">-- Chọn --</option>
          <option>Điện tử</option>
          <option>Quần áo</option>
          <option>Đồ ăn</option>
          <option>Sách</option>
          <option>Khác</option>
        </select>
        {errors.danhMuc && <div style={{ color: '#b91c1c' }}>{errors.danhMuc}</div>}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
        <div style={{ flex: 1 }}>
          <label>Giá</label>
          <input className="input" type="number" value={gia} onChange={e => setGia(Number(e.target.value))} />
          {errors.gia && <div style={{ color: '#b91c1c' }}>{errors.gia}</div>}
        </div>
        <div style={{ width: 160 }}>
          <label>Số lượng</label>
          <input className="input" type="number" value={soLuong} onChange={e => setSoLuong(Number(e.target.value))} />
          {errors.soLuong && <div style={{ color: '#b91c1c' }}>{errors.soLuong}</div>}
        </div>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>Mô tả</label>
        <textarea className="input" rows={4} value={moTa} onChange={e => setMoTa(e.target.value)} />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn primary" type="submit">{mode === 'add' ? 'Thêm' : 'Lưu'}</button>
        <button type="button" className="btn" onClick={() => history.back()}>Hủy</button>
      </div>
    </form>
  );
}
