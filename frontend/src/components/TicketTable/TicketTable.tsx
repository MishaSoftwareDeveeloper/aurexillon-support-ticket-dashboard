import './TicketTable.scss'
import { Link } from 'react-router-dom'
import { StatusBadge } from '../StatusBadge'
import { StatusSelect } from '../StatusSelect'
import type { TicketListItem } from '../../types/ticket'
import type { TicketStatus } from '../../types/enums'

interface TicketTableProps {
  tickets: TicketListItem[]
  onStatusChange: (id: number, status: TicketStatus) => void
  updatingId?: number | null
}

function formatDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function TicketTable({
  tickets,
  onStatusChange,
  updatingId,
}: TicketTableProps) {
  return (
    <table className="ticket-table">
      <thead className="ticket-table__head">
        <tr>
          <th className="ticket-table__th">Title</th>
          <th className="ticket-table__th">Customer</th>
          <th className="ticket-table__th">Status</th>
          <th className="ticket-table__th">Priority</th>
          <th className="ticket-table__th">Created</th>
          <th className="ticket-table__th">Update status</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map((ticket) => (
          <tr key={ticket.id} className="ticket-table__row">
            <td className="ticket-table__cell" data-label="Title">
              <Link
                className="ticket-table__title-link"
                to={`/tickets/${ticket.id}`}
              >
                {ticket.title}
              </Link>
            </td>
            <td className="ticket-table__cell" data-label="Customer">
              {ticket.customerName}
            </td>
            <td className="ticket-table__cell" data-label="Status">
              <StatusBadge kind="status" value={ticket.status} />
            </td>
            <td className="ticket-table__cell" data-label="Priority">
              <StatusBadge kind="priority" value={ticket.priority} />
            </td>
            <td className="ticket-table__cell" data-label="Created">
              {formatDate(ticket.createdAt)}
            </td>
            <td className="ticket-table__cell" data-label="Update status">
              <StatusSelect
                value={ticket.status}
                disabled={updatingId === ticket.id}
                ariaLabel={`Update status for ${ticket.title}`}
                onChange={(status) => onStatusChange(ticket.id, status)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
