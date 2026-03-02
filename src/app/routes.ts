import { createBrowserRouter } from 'react-router';
import Root from './pages/Root';
import Dashboard from './pages/Dashboard';
import AddGraduate from './pages/AddGraduate';
import AllGraduates from './pages/AllGraduates';
import Analytics from './pages/Analytics';
import GraduateDetail from './pages/GraduateDetail';
import Login from './pages/Login';
import Register from './pages/Register';

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: 'add', Component: AddGraduate },
      { path: 'graduates', Component: AllGraduates },
      { path: 'graduates/:id', Component: GraduateDetail },
      { path: 'analytics', Component: Analytics },
    ],
  },
]);