import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <h1 style={{ margin: 0 }}>Quản lý sản phẩm</h1>
        <nav style={{ marginLeft: 8 }}>
          <Link to="/">Danh sách</Link>
          <Link to="/add" style={{ marginLeft: 10 }}>Thêm sản phẩm</Link>
        </nav>
      </div>
      <div style={{ fontSize: 14, opacity: 0.9 }}>Demo React + TypeScript</div>
    </header>
  );
}
