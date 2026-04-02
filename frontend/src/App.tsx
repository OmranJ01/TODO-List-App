import { useState } from 'react';
import LoginPage    from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TodosPage    from './pages/TodosPage';
import type { User, Page } from './types';

function App() {
  const [page, setPage] = useState<Page>('login');
  const [user, setUser] = useState<User | null>(null);

  function handleLogin(userData: User): void {
    setUser(userData);
    setPage('todos');
  }

  function handleLogout(): void {
    localStorage.removeItem('token');
    setUser(null);
    setPage('login');
  }

  if (page === 'register') {
    return <RegisterPage onNavigate={setPage} />;
  }

  if (page === 'todos' && user) {
    return <TodosPage user={user} onLogout={handleLogout} />;
  }

  return <LoginPage onLogin={handleLogin} onNavigate={setPage} />;
}

export default App;
