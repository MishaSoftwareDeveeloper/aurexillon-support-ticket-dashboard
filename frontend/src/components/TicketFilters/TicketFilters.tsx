import './TicketFilters.scss'
import {
  TICKET_PRIORITY_LABELS,
  TICKET_PRIORITY_OPTIONS,
  TICKET_STATUS_LABELS,
  TICKET_STATUS_OPTIONS,
  type TicketPriority,
  type TicketStatus,
} from '../../types/enums'
import type { TicketFilters as TicketFiltersValue } from '../../types/ticket'

interface TicketFiltersProps {
  filters: TicketFiltersValue
  onChange: (filters: TicketFiltersValue) => void
  onReset: () => void
}

export function TicketFilters({
  filters,
  onChange,
  onReset,
}: TicketFiltersProps) {
  const handleStatusChange = (value: string) => {
    onChange({
      ...filters,
      status: value === '' ? undefined : (value as TicketStatus),
    })
  }

  const handlePriorityChange = (value: string) => {
    onChange({
      ...filters,
      priority: value === '' ? undefined : (value as TicketPriority),
    })
  }

  const hasActiveFilters = Boolean(filters.status || filters.priority)

  return (
    <div className="ticket-filters">
      <div className="ticket-filters__field">
        <label className="ticket-filters__label" htmlFor="filter-status">
          Status
        </label>
        <select
          id="filter-status"
          className="ticket-filters__select"
          value={filters.status ?? ''}
          onChange={(event) => handleStatusChange(event.target.value)}
        >
          <option value="">All statuses</option>
          {TICKET_STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {TICKET_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      <div className="ticket-filters__field">
        <label className="ticket-filters__label" htmlFor="filter-priority">
          Priority
        </label>
        <select
          id="filter-priority"
          className="ticket-filters__select"
          value={filters.priority ?? ''}
          onChange={(event) => handlePriorityChange(event.target.value)}
        >
          <option value="">All priorities</option>
          {TICKET_PRIORITY_OPTIONS.map((priority) => (
            <option key={priority} value={priority}>
              {TICKET_PRIORITY_LABELS[priority]}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="btn btn--secondary ticket-filters__reset"
        onClick={onReset}
        disabled={!hasActiveFilters}
      >
        Reset
      </button>
    </div>
  )
}
