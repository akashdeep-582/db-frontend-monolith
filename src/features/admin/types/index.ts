import type { PropertyStatus, PropertyType, FurnishedStatus } from '@/features/properties/types'

export interface AdminProperty {
  id: string
  ownerId: string
  ownerName: string
  title: string
  city: string
  locality: string
  address: string
  price: number
  type: PropertyType
  furnished: FurnishedStatus
  status: PropertyStatus
  primaryImage: string | null
  createdAt: string
}

export interface AdminPropertyDto {
  id: string
  owner_id: string
  owner_name: string
  title: string
  city: string
  locality: string
  address: string
  price: number
  type: PropertyType
  furnished: FurnishedStatus
  status: PropertyStatus
  primary_image: string | null
  created_at: string
}

export interface AdminUser {
  id: string
  email: string
  fullName: string
  phone: string
  role: string
  status: 'active' | 'inactive'
  createdAt: string
}

export interface AdminUserDto {
  id: string
  email: string
  full_name: string
  phone: string
  role: string
  status: 'active' | 'inactive'
  created_at: string
}
