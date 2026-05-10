export type Role = 'tenant' | 'owner' | 'admin'

export interface User {
  id: string
  email: string
  name: string
  role: Role
}

export interface AuthState {
  token: string | null
  user: User | null
  role: Role | null
  login: (token: string, user: User) => void
  logout: () => void
}

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  full_name: string
  email: string
  phone: string
  password: string
  role: 'tenant' | 'owner'
}

export interface VerifyDto {
  email: string
  code: string
}

export interface LoginResponse {
  tokens: { accessToken: string }
  user: { id: string; email: string; full_name: string; role: Role }
}
