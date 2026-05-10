import { useQuery } from '@tanstack/react-query'
import apiClient from '@/lib/api-client'
import type {
  Property,
  PropertyDetail,
  PropertyDto,
  PropertyDetailDto,
  PropertyFilters,
} from '../types'

function mapProperty(dto: PropertyDto): Property {
  return {
    id: dto.id,
    title: dto.title,
    city: dto.city,
    locality: dto.locality,
    address: dto.address,
    price: dto.price,
    type: dto.type,
    furnished: dto.furnished,
    description: dto.description,
    areaSqft: dto.area_sqft,
    floor: dto.floor,
    totalFloors: dto.total_floors,
    parking: dto.parking,
    availableFrom: dto.available_from,
    status: dto.status,
    ownerName: dto.owner_name,
    primaryImage: dto.primary_image,
    createdAt: dto.created_at,
  }
}

function mapPropertyDetail(dto: PropertyDetailDto): PropertyDetail {
  return {
    ...mapProperty(dto),
    ownerPhone: dto.owner_phone,
    images: dto.images.map((img) => ({
      id: img.id,
      url: img.url,
      isPrimary: img.is_primary,
    })),
  }
}

export async function getPropertiesApi(filters: PropertyFilters = {}): Promise<Property[]> {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, v]) => v !== '' && v !== undefined)
  )
  const res = await apiClient.get<{ properties: PropertyDto[] }>('/properties', { params })
  return res.data.properties.map(mapProperty)
}

export async function getPropertyApi(id: string): Promise<PropertyDetail> {
  const res = await apiClient.get<PropertyDetailDto>(`/properties/${id}`)
  return mapPropertyDetail(res.data)
}

export function useProperties(filters: PropertyFilters = {}) {
  return useQuery({
    queryKey: ['properties', filters],
    queryFn: () => getPropertiesApi(filters),
  })
}

export function useProperty(id: string) {
  return useQuery({
    queryKey: ['property', id],
    queryFn: () => getPropertyApi(id),
    enabled: !!id,
  })
}
