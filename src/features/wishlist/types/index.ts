export interface WishlistItem {
  id: string
  propertyId: string
  title: string
  city: string
  locality: string
  price: number
  type: string
  furnished: string
  primaryImage: string | null
  createdAt: string
}

export interface WishlistItemDto {
  id: string
  property_id: string
  title: string
  city: string
  locality: string
  price: number
  type: string
  furnished: string
  primary_image: string | null
  created_at: string
}
