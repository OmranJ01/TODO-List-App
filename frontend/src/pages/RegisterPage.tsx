import { useState } from 'react';
import { registerUser } from '../api';
import type { Page, RegisterForm } from '../types';

interface Props {
  onNavigate: (page: Page) => void;
}

function RegisterPage({ onNavigate }: Props) {
  const [form, setForm]       = useState<RegisterForm>({ username: '', email: '', password: '' });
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
      await registerUser(form);
      onNavigate('login');
    } catch (err: any) {
      const message = err.response?.data?.error ?? 'Network error — is the server running?';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="card-logo">✅ TodoApp</div>
        <h1>Create account ✨</h1>
        <p>Start managing your todos in seconds</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
            required
          />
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
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <button type="button" className="switch-btn" onClick={() => onNavigate('login')}>
          Already have an account? Sign in
        </button>

      </div>
    </div>
  );
}

export default RegisterPage;
