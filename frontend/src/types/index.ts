// All shared types in one place

export interface User {
  id:       number;
  username: string;
  email:    string;
}

export interface Todo {
  id:         number;
  user_id:    number;
  title:      string;
  content:    string;
  created_at: string;
}

export interface LoginForm {
  email:    string;
  password: string;
}

export interface RegisterForm {
  username: string;
  email:    string;
  password: string;
}

export interface TodoForm {
  title:   string;
  content: string;
}

export type Page = 'login' | 'register' | 'todos';
