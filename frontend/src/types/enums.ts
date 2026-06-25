export type TicketStatus = 'open' | 'inProgress' | 'resolved'

export type TicketPriority = 'low' | 'medium' | 'high'

export const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  open: 'Open',
  inProgress: 'In Progress',
  resolved: 'Resolved',
}

export const TICKET_PRIORITY_LABELS: Record<TicketPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

export const TICKET_STATUS_OPTIONS: TicketStatus[] = [
  'open',
  'inProgress',
  'resolved',
]

export const TICKET_PRIORITY_OPTIONS: TicketPriority[] = [
  'low',
  'medium',
  'high',
]
