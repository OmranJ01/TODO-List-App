import type { User, Todo, LoginForm, RegisterForm, TodoForm } from '../types';

function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('token');
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw { response: { data: body } };
  }
  return res.json();
}

// ── Auth calls ────────────────────────────────────────────

export async function loginUser(form: LoginForm): Promise<{ token: string; user: User }> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(form),
  });
  return handleResponse(res);
}

export async function registerUser(form: RegisterForm): Promise<void> {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(form),
  });
  await handleResponse(res);
}

// ── Todo calls ────────────────────────────────────────────

export async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch('/api/todos', { headers: getHeaders() });
  const data = await handleResponse<{ todos: Todo[] }>(res);
  return data.todos;
}

export async function addTodo(form: TodoForm): Promise<Todo> {
  const res = await fetch('/api/todos', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(form),
  });
  const data = await handleResponse<{ todo: Todo }>(res);
  return data.todo;
}

export async function deleteTodo(id: number): Promise<void> {
  const res = await fetch(`/api/todos/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  await handleResponse(res);
}
