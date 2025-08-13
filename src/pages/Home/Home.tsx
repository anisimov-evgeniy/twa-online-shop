import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  SkinOutlined,
  UserOutlined,
  ShoppingOutlined,
  ShoppingCartOutlined,
  SearchOutlined,
  HeartOutlined,
  InboxOutlined,
  FireOutlined,
} from '@ant-design/icons';
import { Badge } from 'antd';
import styles from './Home.module.scss';

const items = [
  { key: 'clothes', to: '/catalog', icon: SkinOutlined, color: '#E6F4FF', fg: '#1677ff' },
  { key: 'profile', to: '/profile', icon: UserOutlined, color: '#F0E9FF', fg: '#6e59f0' },
  { key: 'lingerie', to: '/lingerie', icon: ShoppingOutlined, color: '#FFECE3', fg: '#fa8c16' },
  {
    key: 'cart',
    to: '/cart',
    icon: ShoppingCartOutlined,
    color: '#E9FAEF',
    fg: '#52c41a',
    badge: 2,
  },
  { key: 'search', to: '/search', icon: SearchOutlined, color: '#EAF3FF', fg: '#2f54eb' },
  { key: 'fav', to: '/favorites', icon: HeartOutlined, color: '#FFE9EE', fg: '#ff4d4f', badge: 1 },
  { key: 'wh2', to: '/warehouse-2', icon: InboxOutlined, color: '#FFF4E6', fg: '#d48806' },
  { key: 'new', to: '/new', icon: FireOutlined, color: '#FFF5E6', fg: '#fa541c' },
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {items.map(({ key, to, icon: Icon, color, fg, badge }) => {
          const IconNode = (
            <div className={styles.iconWrapper} style={{ backgroundColor: color }}>
              <Icon style={{ fontSize: 28, color: fg }} />
            </div>
          );

          return (
            <Link
              key={key}
              to={to}
              className={styles.tileLink}
              aria-label={t(`menu.${key}`) as string}
            >
              <div className={styles.tile}>
                {badge ? (
                  <Badge count={badge} className={styles.badge}>
                    {IconNode}
                  </Badge>
                ) : (
                  IconNode
                )}
                <div className={styles.label}>{t(`menu.${key}`)}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
