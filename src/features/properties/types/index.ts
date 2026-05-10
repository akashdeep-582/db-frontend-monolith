export type PropertyType = '1BHK' | '2BHK' | '3BHK' | 'Studio' | 'Villa'
export type FurnishedStatus = 'furnished' | 'semi' | 'unfurnished'
export type PropertyStatus = 'pending' | 'approved' | 'rejected'

export interface Property {
  id: string
  title: string
  city: string
  locality: string
  address: string
  price: number
  type: PropertyType
  furnished: FurnishedStatus
  description: string
  areaSqft: number | null
  floor: number | null
  totalFloors: number | null
  parking: boolean
  availableFrom: string | null
  status: PropertyStatus
  ownerName: string
  primaryImage: string | null
  createdAt: string
}

export interface PropertyImage {
  id: string
  url: string
  isPrimary: boolean
}

export interface PropertyDetail extends Property {
  ownerPhone: string
  images: PropertyImage[]
}

export interface PropertyFilters {
  city?: string
  type?: PropertyType | ''
  furnished?: FurnishedStatus | ''
  min_price?: string
  max_price?: string
}

// Raw API DTOs
export interface PropertyDto {
  id: string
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

export interface PropertyDetailDto extends PropertyDto {
  owner_phone: string
  images: { id: string; url: string; is_primary: boolean }[]
}
