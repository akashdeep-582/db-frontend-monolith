import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/lib/api-client'
import type { Visit, VisitDto, CreateVisitDto } from '../types'

function mapVisit(dto: VisitDto): Visit {
  return {
    id: dto.id,
    propertyId: dto.property_id,
    propertyTitle: dto.property_title,
    city: dto.city,
    locality: dto.locality,
    requestedDate: dto.requested_date,
    requestedTime: dto.requested_time,
    message: dto.message,
    status: dto.status,
    rejectionReason: dto.rejection_reason,
    createdAt: dto.created_at,
  }
}

export async function getVisitsApi(): Promise<Visit[]> {
  const res = await apiClient.get<{ visits: VisitDto[] }>('/visits')
  return res.data.visits.map(mapVisit)
}

export async function createVisitApi(dto: CreateVisitDto): Promise<Visit> {
  const res = await apiClient.post<VisitDto>('/visits', dto)
  return mapVisit(res.data)
}

export function useVisits() {
  return useQuery({
    queryKey: ['visits'],
    queryFn: getVisitsApi,
  })
}

export function useCreateVisit() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createVisitApi,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['visits'] }),
  })
}
