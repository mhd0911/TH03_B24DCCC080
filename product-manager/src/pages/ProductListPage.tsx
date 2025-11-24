import React, { useMemo, useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { Link } from 'react-router-dom';

export default function ProductListPage() {
  const { state } = useProducts();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = useMemo(() => {
    return state.products.filter(p => {
      const matchQ = p.ten.toLowerCase().includes(q.toLowerCase());
      const matchCat = category ? p.danhMuc === category : true;
      const matchMin = minPrice ? p.gia >= Number(minPrice) : true;
      const matchMax = maxPrice ? p.gia <= Number(maxPrice) : true;
      return matchQ && matchCat && matchMin && matchMax;
    });
  }, [state.products, q, category, minPrice, maxPrice]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const display = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages]);

  return (
    <div className="container">
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <div style={{ flex: 1 }}>
          <SearchBar value={q} onChange={setQ} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/add" className="btn primary">Thêm sản phẩm</Link>
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <FilterBar category={category} setCategory={setCategory} minPrice={minPrice} setMinPrice={setMinPrice} maxPrice={maxPrice} setMaxPrice={setMaxPrice} />
      </div>

      <div className="grid-3">
        {display.map(p => <ProductCard key={p.id} p={p} />)}
      </div>

      <Pagination total={total} perPage={perPage} current={page} onPage={setPage} />
    </div>
  );
}
