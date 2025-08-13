import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export const locales = [
  { value: 'ru', label: 'EN' },
  { value: 'en', label: 'RU' },
];

const resources = {
  ru: {
    translation: {
      menu: {
        clothes: 'Одежда',
        profile: 'Личный кабинет',
        lingerie: 'Бельё',
        cart: 'Корзина',
        search: 'Поиск по артикулу',
        fav: 'Избранное',
        wh2: 'Склад №2',
        new: 'Новинки',
      },
      common: {
        theme: 'Тема',
        language: 'EN',
        close: 'Закрыть',
        logout: 'Выйти',
        guest: 'Гость',
        sort: 'Сортировка',
      },
      login: {
        title: 'Вход',
        username: 'Логин',
        password: 'Пароль',
        submit: 'Войти',
        username_placeholder: 'Введите логин',
        password_placeholder: 'Введите пароль',
        or: 'или',
        with_telegram: 'Войти через Telegram',
      },
      filters: {
        brand: 'Бренд',
        supplier: 'Поставщик',
        category: 'Категория',
        gender: 'Пол',
        age: 'Возраст',
      },
      sort: {
        brand: 'Бренд',
        name: 'Название',
        price: 'Цена',
        newest: 'Новизна',
        asc: 'По возрастанию',
        desc: 'По убыванию',
      },
    },
  },
  en: {
    translation: {
      menu: {
        clothes: 'Clothes',
        profile: 'Profile',
        lingerie: 'Lingerie',
        cart: 'Cart',
        search: 'Search by SKU',
        fav: 'Favorites',
        wh2: 'Warehouse #2',
        new: 'New',
      },
      common: {
        theme: 'Theme',
        language: 'РУ',
        close: 'Close',
        logout: 'Logout',
        guest: 'Guest',
        sort: 'Sort',
      },
      login: {
        title: 'Login',
        username: 'Username',
        password: 'Password',
        submit: 'Login',
        username_placeholder: 'Enter username',
        password_placeholder: 'Enter password',
        or: 'or',
        with_telegram: 'Login with Telegram',
      },
      filters: {
        brand: 'Brand',
        supplier: 'Supplier',
        category: 'Category',
        gender: 'Gender',
        age: 'Age',
      },
      sort: {
        brand: 'Brand',
        name: 'Name',
        price: 'Price',
        newest: 'Newest',
        asc: 'Ascending',
        desc: 'Descending',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'ru',
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
});

export default i18n;
