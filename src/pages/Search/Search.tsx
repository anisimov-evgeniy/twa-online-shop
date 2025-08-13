import { Input, Space } from 'antd';
import { useState } from 'react';
import { useProducts } from '@/entities/product/queries.ts';
import ProductCard from '@/entities/product/ProductCard.tsx';

export default function Search() {
  const [q, setQ] = useState('');

  const { data } = useProducts({ page: 0, size: 24, vendorCode: q });

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Input placeholder="Артикул" value={q} onChange={(e) => setQ(e.target.value)} allowClear />
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {data?.body.content?.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </Space>
  );
}
