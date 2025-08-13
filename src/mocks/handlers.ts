import { http, HttpResponse } from 'msw';
import productsSeed from './data/products.json';
import filtersSeed from './data/filters.json';

const products = [...Array(24)].map((_, i) => ({
  ...productsSeed[0],
  id: i + 1,
  vendorCode: `ART-${1000 + i}`,
  brandName: i % 2 ? 'Nike' : 'Adidas',
  supplier: i % 3 ? 'Склад №1' : 'Склад №2',
  sale: i % 5 === 0,
}));

export const handlers = [
  // Auth - ТОЛЬКО мок через Telegram initData
  http.post('/api/v1/auth/telegram', async () => {
    return HttpResponse.json({
      accessToken: 'mock-token',
      refreshToken: 'mock-refresh',
      expiresIn: 3600,
    });
  }),

  // Products с пагинацией/сортировкой/фильтрами
  http.get('/api/v1/products', ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? 0);
    const size = Number(url.searchParams.get('size') ?? 10);
    const sort = url.searchParams.get('sort') ?? 'brandName';
    const dir = (url.searchParams.get('direction') ?? 'asc') as 'asc' | 'desc';
    const q = (k: string) => url.searchParams.get(k)?.toLowerCase();

    let list = products.filter(
      (p) =>
        (!q('brandName') || p.brandName.toLowerCase().includes(q('brandName')!)) &&
        (!q('vendorCode') || p.vendorCode.toLowerCase().includes(q('vendorCode')!)) &&
        (!q('supplier') || p.supplier.toLowerCase().includes(q('supplier')!)) &&
        (!q('category') || (p as any).category?.toLowerCase().includes(q('category')!)) &&
        (!q('gender') || (p as any).gender?.toLowerCase().includes(q('gender')!)) &&
        (!q('age') || (p as any).age?.toLowerCase().includes(q('age')!)),
    );

    list.sort((a: any, b: any) => {
      const va = sort === 'price' ? a.price.amount : a[sort];
      const vb = sort === 'price' ? b.price.amount : b[sort];
      if (va === vb) return 0;
      return dir === 'asc' ? (va > vb ? 1 : -1) : va < vb ? 1 : -1;
    });

    const total = list.length;
    const start = page * size;
    const items = list.slice(start, start + size);

    return HttpResponse.json(
      { content: items, page, size, totalElements: total, totalPages: Math.ceil(total / size) },
      {
        headers: {
          'X-Total-Count': String(total),
          'X-Total-Pages': String(Math.ceil(total / size)),
        },
      },
    );
  }),

  // Filters
  http.get('/api/v1/brands', () => HttpResponse.json((filtersSeed as any).brands)),
  http.get('/api/v1/suppliers', () => HttpResponse.json((filtersSeed as any).suppliers)),
  http.get('/api/v1/categories', () => HttpResponse.json((filtersSeed as any).categories)),
  http.get('/api/v1/genders', () => HttpResponse.json((filtersSeed as any).genders)),
  http.get('/api/v1/ages', () => HttpResponse.json((filtersSeed as any).ages)),
];
