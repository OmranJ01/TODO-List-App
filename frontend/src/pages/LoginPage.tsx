import { useState } from 'react';
import { loginUser } from '../api';
import type { User, Page, LoginForm } from '../types';

interface Props {
  onLogin:    (user: User) => void;
  onNavigate: (page: Page) => void;
}

function LoginPage({ onLogin, onNavigate }: Props) {
  const [form, setForm]       = useState<LoginForm>({ email: '', password: '' });
  const [error, setError]     = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await loginUser(form);
      localStorage.setItem('token', data.token);
      onLogin(data.user);
    } catch (err: any) {
      // Axios wraps the error — the message is in err.response.data.error
      const message = err.response?.data?.error ?? 'Network error — is the server running?';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="card-logo">✅ TodoApp</div>
        <h1>Welcome back 👋</h1>
        <p>Sign in to continue to your todos</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email address"
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />

          {error && <p className="error-msg">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <button type="button" className="switch-btn" onClick={() => onNavigate('register')}>
          Don't have an account? Register
        </button>

      </div>
    </div>
  );
}

export default LoginPage;
