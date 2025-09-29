import { Card } from 'antd';
import styles from './ProductCard.module.scss';

type Product = {
  id: number;
  brandName: string;
  vendorCode: string;
  photos?: string[];
  sizes?: string[];
  price?: { amount: number; currency: string };
};

export default function ProductCard({ p }: { p: Product }) {
  const photo = p.photos?.[0] || '/images/placeholder.png';

  return (
    <Card
      className={styles.card}
      cover={<img className={styles.image} src={photo} alt={p.brandName} loading="lazy" />}
      bodyStyle={{ padding: 0 }}
    >
      <div className={styles.body}>
        <div className={styles.brand} title={p.brandName}>
          {p.brandName}
        </div>
        <div className={styles.sizes}>{p.sizes?.join(' ')}</div>
        <div className={styles.vendor}>{p.vendorCode}</div>
        <div className={styles.price}>
          {p.price?.amount} {p.price?.currency === 'RUB' ? '₽' : p.price?.currency}
        </div>
      </div>
    </Card>
  );
}
