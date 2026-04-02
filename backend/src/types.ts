export interface User {
  id:         number;
  username:   string;
  email:      string;
  password:   string;
  created_at: string;
}

export interface Todo {
  id:         number;
  user_id:    number;
  title:      string;
  content:    string;
  created_at: string;
}

export interface JwtPayload {
  id:       number;
  username: string;
}

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
