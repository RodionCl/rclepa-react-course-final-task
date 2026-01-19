export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  username: string;
}

export interface LoginData {
  username: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  fullName: string;
}
