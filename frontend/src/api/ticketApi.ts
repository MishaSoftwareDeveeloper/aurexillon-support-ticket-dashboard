import { apiClient } from './apiClient'
import type {
  CreateTicketRequest,
  TicketDetail,
  TicketFilters,
  TicketListItem,
  UpdateTicketRequest,
} from '../types/ticket'

const TICKETS_PATH = '/api/tickets'

export async function getTickets(
  filters: TicketFilters = {},
): Promise<TicketListItem[]> {
  const params: Record<string, string> = {}

  if (filters.status) {
    params.status = filters.status
  }

  if (filters.priority) {
    params.priority = filters.priority
  }

  const response = await apiClient.get<TicketListItem[]>(TICKETS_PATH, {
    params,
  })

  return response.data
}

export async function getTicket(id: number): Promise<TicketDetail> {
  const response = await apiClient.get<TicketDetail>(`${TICKETS_PATH}/${id}`)
  return response.data
}

export async function createTicket(
  request: CreateTicketRequest,
): Promise<TicketDetail> {
  const response = await apiClient.post<TicketDetail>(TICKETS_PATH, request)
  return response.data
}

export async function updateTicket(
  id: number,
  request: UpdateTicketRequest,
): Promise<TicketDetail> {
  const response = await apiClient.patch<TicketDetail>(
    `${TICKETS_PATH}/${id}`,
    request,
  )
  return response.data
}
