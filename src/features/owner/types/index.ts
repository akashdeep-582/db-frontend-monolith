import type { Property, PropertyStatus, PropertyType, FurnishedStatus } from '@/features/properties/types'

export interface OwnerProperty extends Property {
  ownerId: string
}

export interface CreatePropertyDto {
  title: string
  city: string
  locality: string
  address: string
  price: number
  type: PropertyType
  furnished: FurnishedStatus
  parking: boolean
  description?: string
  area_sqft?: number
  floor?: number
  total_floors?: number
  available_from?: string
}

export interface OwnerPropertyDto {
  id: string
  owner_id: string
  title: string
  city: string
  locality: string
  address: string
  price: number
  type: PropertyType
  furnished: FurnishedStatus
  description: string
  area_sqft: number | null
  floor: number | null
  total_floors: number | null
  parking: boolean
  available_from: string | null
  status: PropertyStatus
  owner_name: string
  primary_image: string | null
  created_at: string
}

export interface ImageUploadResponse {
  upload_url: string
  s3_url: string
}
