export type VisitStatus = 'pending' | 'approved' | 'rejected'

export interface Visit {
  id: string
  propertyId: string
  propertyTitle: string
  city: string
  locality: string
  requestedDate: string
  requestedTime: string
  message: string | null
  status: VisitStatus
  rejectionReason: string | null
  createdAt: string
}

export interface VisitDto {
  id: string
  property_id: string
  property_title: string
  city: string
  locality: string
  requested_date: string
  requested_time: string
  message: string | null
  status: VisitStatus
  rejection_reason: string | null
  created_at: string
}

export interface CreateVisitDto {
  property_id: string
  requested_date: string
  requested_time: string
  message?: string
}
