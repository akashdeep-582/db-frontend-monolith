import { useMutation } from '@tanstack/react-query'
import apiClient from '@/lib/api-client'
import type { LoginDto, LoginResponse, RegisterDto, VerifyDto } from '../types'

export async function loginApi(dto: LoginDto): Promise<LoginResponse> {
  const res = await apiClient.post<LoginResponse>('/auth/login', dto)
  return res.data
}

export async function registerApi(dto: RegisterDto): Promise<{ message: string }> {
  const res = await apiClient.post<{ message: string }>('/auth/register', dto)
  return res.data
}

export async function verifyEmailApi(dto: VerifyDto): Promise<{ message: string }> {
  const res = await apiClient.post<{ message: string }>('/auth/verify', dto)
  return res.data
}

export async function resendCodeApi(email: string): Promise<{ message: string }> {
  const res = await apiClient.post<{ message: string }>('/auth/resend-code', { email })
  return res.data
}

export function useLogin() {
  return useMutation({ mutationFn: loginApi })
}

export function useRegister() {
  return useMutation({ mutationFn: registerApi })
}

export function useVerifyEmail() {
  return useMutation({ mutationFn: verifyEmailApi })
}

export function useResendCode() {
  return useMutation({ mutationFn: resendCodeApi })
}
