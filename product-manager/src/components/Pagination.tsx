import React from 'react';

export default function Pagination({ total, perPage, current, onPage }: { total: number; perPage: number; current: number; onPage: (n: number) => void }) {
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12 }}>
      <button className="btn" disabled={current === 1} onClick={() => onPage(current - 1)}>Previous</button>
      {pages.map(pg => (
        <button key={pg} className="btn" style={pg === current ? { background: '#eef2ff', borderColor: '#c7d2fe' } : {}} onClick={() => onPage(pg)}>
          {pg}
        </button>
      ))}
      <button className="btn" disabled={current === totalPages} onClick={() => onPage(current + 1)}>Next</button>
      <div className="small text-muted" style={{ marginLeft: 12 }}>Tổng: {total} sản phẩm • Trang {current}/{totalPages}</div>
    </div>
  );
}
