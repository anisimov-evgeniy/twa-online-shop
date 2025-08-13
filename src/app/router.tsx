import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from '@/app/layout/AppLayout';
import Home from '@/pages/Home/Home.tsx';
import Catalog from '@/pages/Catalog/Catalog.tsx';
import Profile from '@/pages/Profile/Profile.tsx';
import Lingerie from '@/pages/Lingerie/Lingerie.tsx';
import Cart from '@/pages/Cart/Cart.tsx';
import Favorites from '@/pages/Favorites/Favorites.tsx';
import Search from '@/pages/Search/Search.tsx';
import Warehouse2 from '@/pages/Warehouse2/Warehouse2.tsx';
import New from '@/pages/New/New.tsx';
import Login from '@/pages/Login/Login.tsx';

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/catalog', element: <Catalog /> },
      { path: '/profile', element: <Profile /> },
      { path: '/lingerie', element: <Lingerie /> },
      { path: '/cart', element: <Cart /> },
      { path: '/favorites', element: <Favorites /> },
      { path: '/search', element: <Search /> },
      { path: '/warehouse-2', element: <Warehouse2 /> },
      { path: '/new', element: <New /> },
      { path: '/login', element: <Login /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
