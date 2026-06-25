import './StatusBadge.scss'
import {
  TICKET_PRIORITY_LABELS,
  TICKET_STATUS_LABELS,
  type TicketPriority,
  type TicketStatus,
} from '../../types/enums'

type StatusBadgeProps =
  | { kind: 'status'; value: TicketStatus }
  | { kind: 'priority'; value: TicketPriority }

export function StatusBadge(props: StatusBadgeProps) {
  const label =
    props.kind === 'status'
      ? TICKET_STATUS_LABELS[props.value]
      : TICKET_PRIORITY_LABELS[props.value]

  const modifier = `status-badge--${props.kind}-${props.value}`

  return <span className={`status-badge ${modifier}`}>{label}</span>
}
