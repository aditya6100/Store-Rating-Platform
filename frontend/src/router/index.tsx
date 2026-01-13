import { useRoutes } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import Layout from '../components/Layout';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminStoresPage from '../pages/admin/AdminStoresPage';
import StoreListPage from '../pages/user/StoreListPage';
import StoreOwnerDashboardPage from '../pages/owner/StoreOwnerDashboardPage';
import UpdatePasswordPage from '../pages/UpdatePasswordPage';
import HomePage from '../pages/HomePage'; // Import the new HomePage

// Placeholder Pages
const NotFoundPage = () => <div>404 Not Found</div>;

const routes: RouteObject[] = [
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/',
    element: <Layout />,
    children: [
      { 
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'stores', element: <StoreListPage /> },
          { path: 'update-password', element: <UpdatePasswordPage /> },
        ]
      },
      {
        path: 'admin',
        element: <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']} />,
        children: [
            { path: 'dashboard', element: <AdminDashboardPage /> },
            { path: 'users', element: <AdminUsersPage /> },
            { path: 'stores', element: <AdminStoresPage /> },
        ],
      },
      {
        path: 'owner',
        element: <ProtectedRoute allowedRoles={['STORE_OWNER']} />,
        children: [
            { path: 'dashboard', element: <StoreOwnerDashboardPage /> },
        ],
      },
    ]
  },
  { path: '*', element: <NotFoundPage /> },
];

const AppRouter = () => {
  const element = useRoutes(routes);
  return element;
};

export default AppRouter;
