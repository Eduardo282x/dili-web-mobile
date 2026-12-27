import { Navigate, Route, Routes } from 'react-router';
import { AppLayout } from './components/app-layout';
import { AdminPage } from './pages/admin/admin-page';
import { HomePage } from './pages/home/home-page';
import { UsersPage } from './pages/users/users-page';

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
