import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../atoms/Button';

export default function Layout() {
  const { user, login, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600">TechShare</Link>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm text-gray-600">ようこそ、{user.name}さん</span>
                <Link to="/create" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">記事を書く</Link>
                <Button variant="plain" onClick={logout}>ログアウト</Button>
              </>
            ) : (
              <Button variant="dark" onClick={login}>ログイン</Button>
            )}
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}