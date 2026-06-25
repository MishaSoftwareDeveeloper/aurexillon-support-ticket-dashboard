import './StatusSelect.scss'
import {
  TICKET_STATUS_LABELS,
  TICKET_STATUS_OPTIONS,
  type TicketStatus,
} from '../../types/enums'

interface StatusSelectProps {
  value: TicketStatus
  onChange: (status: TicketStatus) => void
  disabled?: boolean
  id?: string
  ariaLabel?: string
}

export function StatusSelect({
  value,
  onChange,
  disabled = false,
  id,
  ariaLabel = 'Ticket status',
}: StatusSelectProps) {
  return (
    <select
      id={id}
      className="status-select"
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(event) => onChange(event.target.value as TicketStatus)}
    >
      {TICKET_STATUS_OPTIONS.map((status) => (
        <option key={status} value={status}>
          {TICKET_STATUS_LABELS[status]}
        </option>
      ))}
    </select>
  )
}
