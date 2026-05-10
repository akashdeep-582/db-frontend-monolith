import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/lib/api-client'
import type { WishlistItem, WishlistItemDto } from '../types'

function mapItem(dto: WishlistItemDto): WishlistItem {
  return {
    id: dto.id,
    propertyId: dto.property_id,
    title: dto.title,
    city: dto.city,
    locality: dto.locality,
    price: dto.price,
    type: dto.type,
    furnished: dto.furnished,
    primaryImage: dto.primary_image,
    createdAt: dto.created_at,
  }
}

export async function getWishlistApi(): Promise<WishlistItem[]> {
  const res = await apiClient.get<{ wishlists: WishlistItemDto[] }>('/wishlists')
  return res.data.wishlists.map(mapItem)
}

export async function addToWishlistApi(propertyId: string): Promise<void> {
  await apiClient.post('/wishlists', { property_id: propertyId })
}

export async function removeFromWishlistApi(propertyId: string): Promise<void> {
  await apiClient.delete(`/wishlists/${propertyId}`)
}

export function useWishlist() {
  return useQuery({
    queryKey: ['wishlist'],
    queryFn: getWishlistApi,
  })
}

export function useAddToWishlist() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: addToWishlistApi,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['wishlist'] }),
  })
}

export function useRemoveFromWishlist() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: removeFromWishlistApi,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['wishlist'] }),
  })
}
