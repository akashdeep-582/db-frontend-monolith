import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/lib/api-client'
import type { AdminProperty, AdminPropertyDto, AdminUser, AdminUserDto } from '../types'
import type { PropertyStatus } from '@/features/properties/types'

function mapAdminProperty(dto: AdminPropertyDto): AdminProperty {
  return {
    id: dto.id,
    ownerId: dto.owner_id,
    ownerName: dto.owner_name,
    title: dto.title,
    city: dto.city,
    locality: dto.locality,
    address: dto.address,
    price: dto.price,
    type: dto.type,
    furnished: dto.furnished,
    status: dto.status,
    primaryImage: dto.primary_image,
    createdAt: dto.created_at,
  }
}

function mapAdminUser(dto: AdminUserDto): AdminUser {
  return {
    id: dto.id,
    email: dto.email,
    fullName: dto.full_name,
    phone: dto.phone,
    role: dto.role,
    status: dto.status,
    createdAt: dto.created_at,
  }
}

export async function getAdminPropertiesApi(): Promise<AdminProperty[]> {
  const res = await apiClient.get<{ properties: AdminPropertyDto[] }>('/admin/properties')
  return res.data.properties.map(mapAdminProperty)
}

export async function updatePropertyStatusApi(id: string, status: PropertyStatus): Promise<void> {
  await apiClient.patch(`/admin/properties/${id}`, { status })
}

export async function getAdminUsersApi(): Promise<AdminUser[]> {
  const res = await apiClient.get<{ users: AdminUserDto[] }>('/admin/users')
  return res.data.users.map(mapAdminUser)
}

export async function updateUserStatusApi(id: string, status: 'active' | 'inactive'): Promise<void> {
  await apiClient.patch(`/admin/users/${id}`, { status })
}

export function useAdminProperties() {
  return useQuery({
    queryKey: ['admin-properties'],
    queryFn: getAdminPropertiesApi,
  })
}

export function useUpdatePropertyStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: PropertyStatus }) =>
      updatePropertyStatusApi(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-properties'] }),
  })
}

export function useAdminUsers() {
  return useQuery({
    queryKey: ['admin-users'],
    queryFn: getAdminUsersApi,
  })
}

export function useUpdateUserStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'active' | 'inactive' }) =>
      updateUserStatusApi(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-users'] }),
  })
}
