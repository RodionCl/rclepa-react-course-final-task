export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
}

export interface User extends RegisterData {
  id: number;
}
