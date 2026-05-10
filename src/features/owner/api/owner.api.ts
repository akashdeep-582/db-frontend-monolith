import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/lib/api-client'
import type { OwnerProperty, OwnerPropertyDto, CreatePropertyDto, ImageUploadResponse } from '../types'

function mapOwnerProperty(dto: OwnerPropertyDto): OwnerProperty {
  return {
    id: dto.id,
    ownerId: dto.owner_id,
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

export async function getMyListingsApi(): Promise<OwnerProperty[]> {
  const res = await apiClient.get<{ properties: OwnerPropertyDto[] }>('/properties/my')
  return res.data.properties.map(mapOwnerProperty)
}

export async function createPropertyApi(dto: CreatePropertyDto): Promise<OwnerProperty> {
  const res = await apiClient.post<OwnerPropertyDto>('/properties', dto)
  return mapOwnerProperty(res.data)
}

export async function deletePropertyApi(id: string): Promise<void> {
  await apiClient.delete(`/properties/${id}`)
}

export async function getImageUploadUrlApi(
  propertyId: string,
  fileName: string,
  contentType: string,
  isPrimary: boolean
): Promise<ImageUploadResponse> {
  const res = await apiClient.post<ImageUploadResponse>(`/properties/${propertyId}/images`, {
    file_name: fileName,
    content_type: contentType,
    is_primary: isPrimary,
  })
  return res.data
}

export async function uploadImageToS3(uploadUrl: string, file: File): Promise<void> {
  await fetch(uploadUrl, {
    method: 'PUT',
    body: file,
    headers: { 'Content-Type': file.type },
  })
}

export function useMyListings() {
  return useQuery({
    queryKey: ['my-listings'],
    queryFn: getMyListingsApi,
  })
}

export function useCreateProperty() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createPropertyApi,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['my-listings'] }),
  })
}

export function useDeleteProperty() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deletePropertyApi,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['my-listings'] }),
  })
}
