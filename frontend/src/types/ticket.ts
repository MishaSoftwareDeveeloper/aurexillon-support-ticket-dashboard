import type { TicketPriority, TicketStatus } from './enums'

export interface TicketListItem {
  id: number
  title: string
  customerName: string
  status: TicketStatus
  priority: TicketPriority
  createdAt: string
}

export interface TicketDetail {
  id: number
  title: string
  description: string
  customerName: string
  customerEmail: string
  status: TicketStatus
  priority: TicketPriority
  createdAt: string
  updatedAt: string
}

export interface CreateTicketRequest {
  title: string
  description: string
  customerName: string
  customerEmail: string
  priority: TicketPriority
}

export interface UpdateTicketRequest {
  status?: TicketStatus
  priority?: TicketPriority
}

export interface TicketFilters {
  status?: TicketStatus
  priority?: TicketPriority
}
