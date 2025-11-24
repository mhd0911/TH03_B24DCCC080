


export default function FilterBar({
  category,
  setCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
}: {
  category: string;
  setCategory: (s: string) => void;
  minPrice: string;
  setMinPrice: (s: string) => void;
  maxPrice: string;
  setMaxPrice: (s: string) => void;
}) {
  return (
    <div className="flex" style={{ flexWrap: 'wrap' }}>
      <select className="input" value={category} onChange={e => setCategory(e.target.value)} style={{ width: 220 }}>
        <option value="">Tất cả danh mục</option>
        <option>Điện tử</option>
        <option>Quần áo</option>
        <option>Đồ ăn</option>
        <option>Sách</option>
        <option>Khác</option>
      </select>

      <input
        className="input"
        style={{ width: 140 }}
        type="number"
        placeholder="Giá min"
        value={minPrice}
        onChange={e => setMinPrice(e.target.value)}
      />
      <input
        className="input"
        style={{ width: 140 }}
        type="number"
        placeholder="Giá max"
        value={maxPrice}
        onChange={e => setMaxPrice(e.target.value)}
      />
    </div>
  );
}
