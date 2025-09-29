import { useEffect } from 'react';
import { useMemo, useState } from 'react';
import { Select, Pagination, Segmented } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import ProductCard from '@/entities/product/ProductCard';
import {
  useProducts,
  useBrands,
  useSuppliers,
  useCategories,
  useGenders,
  useAges,
} from '@/entities/product/queries';
import { useTranslation } from 'react-i18next';
import styles from './Catalog.module.scss';
import { useLog } from '@/entities/debug/context/LogContext.tsx';

type SortDir = 'asc' | 'desc';
type SortField =  'updateDateTime' | 'price' | 'brandName';

export default function Catalog() {
  const { t } = useTranslation();
  const { addLog } = useLog();

  const [page, setPage] = useState(1); // antd пагинация 1-based
  const [size, setSize] = useState(10);

  const [sortField, setSortField] = useState<SortField>('updateDateTime');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const [filters, setFilters] = useState<{
    brandName?: string;
    supplier?: string;
    category?: string;
    gender?: string;
    age?: string;
  }>({});

  const { data } = useProducts({
    page: page - 1,
    size,
    sort: sortField,
    direction: sortDir,
    ...filters,
  });

  useEffect(() => {
    if (data?.pages) {
        addLog("Total pages: " + data?.pages)
    }
  }, [data?.pages]);

  const brands = useBrands().data ?? [];
  const suppliers = useSuppliers().data ?? [];
  const categories = useCategories().data ?? [];
  const genders = useGenders().data ?? [];
  const ages = useAges().data ?? [];

  const sortOptions = useMemo(
    () => [
      { value: 'updateDateTime', label: t('sort.newest') },
      { value: 'brandName', label: t('sort.brand') },
      { value: 'price', label: t('sort.price') },
    ],
    [t],
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.filters}>
        <Select
          placeholder={t('filters.brand')}
          allowClear
          className={styles.select}
          options={brands.map((b) => ({ value: b.name, label: b.name }))}
          onChange={(v) => {
            setPage(1);
            setFilters((s) => ({ ...s, brandName: v || undefined }));
          }}
        />
        <Select
          placeholder={t('filters.supplier')}
          allowClear
          className={styles.select}
          options={suppliers.map((b) => ({ value: b.name, label: b.name }))}
          onChange={(v) => {
            setPage(1);
            setFilters((s) => ({ ...s, supplier: v || undefined }));
          }}
        />
        <Select
          placeholder={t('filters.category')}
          allowClear
          className={styles.select}
          options={categories.map((b) => ({ value: b.name, label: b.name }))}
          onChange={(v) => {
            setPage(1);
            setFilters((s) => ({ ...s, category: v || undefined }));
          }}
        />
        <Select
          placeholder={t('filters.gender')}
          allowClear
          className={styles.select}
          options={genders.map((b) => ({ value: b.name, label: b.name }))}
          onChange={(v) => {
            setPage(1);
            setFilters((s) => ({ ...s, gender: v || undefined }));
          }}
        />
        <Select
          placeholder={t('filters.age')}
          allowClear
          className={styles.select}
          options={ages.map((b) => ({ value: b.name, label: b.name }))}
          onChange={(v) => {
            setPage(1);
            setFilters((s) => ({ ...s, age: v || undefined }));
          }}
        />
      </div>

      <div className={styles.sortBox}>
        <span className={styles.sortLabel}>{t('common.sort')}</span>
        <Select<SortField>
          value={sortField}
          options={sortOptions as any}
          onChange={(v) => {
            setSortField(v);
            setPage(1);
          }}
          className={styles.sortSelect}
        />
        <Segmented
          value={sortDir}
          onChange={(v) => {
            setSortDir(v as SortDir);
            setPage(1);
          }}
          options={[
            { label: <ArrowUpOutlined />, value: 'asc' },
            { label: <ArrowDownOutlined />, value: 'desc' },
          ]}
        />
      </div>

      <div className={styles.grid}>
        {data?.body.content?.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>

      <div className={styles.pagination}>
        <Pagination
          current={page}
          pageSize={size}
          total={data?.total ?? 0}
          showSizeChanger
          onChange={(p, s) => {
            setPage(p);
            setSize(s);
          }}
        />
      </div>
    </div>
  );
}
