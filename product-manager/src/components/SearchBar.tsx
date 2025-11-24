import React from 'react';

export default function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <input className="input" placeholder="Tìm theo tên..." value={value} onChange={e => onChange(e.target.value)} />;
}
