import { useState, useEffect } from 'react';
import { fetchTodos, addTodo, deleteTodo } from '../api';
import type { User, Todo, TodoForm } from '../types';

interface Props {
  user:     User;
  onLogout: () => void;
}

function TodosPage({ user, onLogout }: Props) {
  const [todos, setTodos]     = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [fabOpen, setFabOpen] = useState<boolean>(false);
  const [form, setForm]       = useState<TodoForm>({ title: '', content: '' });
  const [adding, setAdding]   = useState<boolean>(false);

  useEffect(() => {
    fetchTodos()
      .then(setTodos)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    if (!form.title.trim()) return;
    setAdding(true);

    try {
      const newTodo = await addTodo(form);
      setTodos([newTodo, ...todos]);
      setForm({ title: '', content: '' });
      setFabOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  }

  async function handleDelete(id: number): Promise<void> {
    try {
      await deleteTodo(id);
      setTodos(todos.filter(t => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  }

  function closeModal(e: React.MouseEvent<HTMLDivElement>): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
      setFabOpen(false);
      setForm({ title: '', content: '' });
    }
  }

  return (
    <div className="todos-page">

      {/* Header */}
      <header className="todos-header">
        <div className="header-left">
          <span className="header-logo">✅</span>
          <div>
            <h1 className="todos-title">My Todos</h1>
            <p className="todos-sub">{todos.length} task{todos.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
        <div className="header-right">
          <span className="header-user">Hey, {user.username} 👋</span>
          <button className="signout-btn" onClick={onLogout}>Sign out</button>
        </div>
      </header>

      {/* Todos grid */}
      <main className="todos-main">
        {loading ? (
          <div className="todos-empty">
            <div className="spinner" />
            <p>Loading your todos...</p>
          </div>
        ) : todos.length === 0 ? (
          <div className="todos-empty">
            <span className="empty-icon">📋</span>
            <p>No todos yet</p>
            <span className="empty-hint">Press the + button to add one</span>
          </div>
        ) : (
          <div className="todos-grid">
            {todos.map((todo, i) => (
              <div
                className="todo-card"
                key={todo.id}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="todo-card-top">
                  <div className="todo-dot" />
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(todo.id)}
                    title="Delete"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </button>
                </div>
                <strong className="todo-card-title">{todo.title}</strong>
                {todo.content && <p className="todo-card-content">{todo.content}</p>}
                <span className="todo-card-date">
                  {new Date(todo.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* FAB */}
      <button
        className={`fab ${fabOpen ? 'fab-open' : ''}`}
        onClick={() => setFabOpen(true)}
        title="Add todo"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </button>

      {/* Modal */}
      {fabOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal">
            <div className="modal-header">
              <h2>New Todo</h2>
              <button
                className="modal-close"
                onClick={() => { setFabOpen(false); setForm({ title: '', content: '' }); }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="modal-field">
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="What needs to be done?"
                  autoFocus
                  required
                />
              </div>
              <div className="modal-field">
                <label>Details <span className="optional">(optional)</span></label>
                <textarea
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                  placeholder="Add some details..."
                  rows={3}
                />
              </div>
              <button type="submit" className="modal-submit" disabled={adding}>
                {adding ? 'Adding...' : 'Add Todo'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default TodosPage;
