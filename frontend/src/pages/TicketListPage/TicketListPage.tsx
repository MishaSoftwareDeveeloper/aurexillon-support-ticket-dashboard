import './TicketListPage.scss'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { TicketFilters } from '../../components/TicketFilters'
import { TicketTable } from '../../components/TicketTable'
import { getTickets, updateTicket } from '../../api/ticketApi'
import { getApiErrorMessage } from '../../api/apiClient'
import { TICKET_STATUS_LABELS, type TicketStatus } from '../../types/enums'
import type {
  TicketFilters as TicketFiltersValue,
  TicketListItem,
} from '../../types/ticket'

interface Feedback {
  type: 'success' | 'error'
  message: string
}

export function TicketListPage() {
  const [tickets, setTickets] = useState<TicketListItem[]>([])
  const [filters, setFilters] = useState<TicketFiltersValue>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const loadTickets = useCallback(async (activeFilters: TicketFiltersValue) => {
    setLoading(true)
    setError(null)
    try {
      const data = await getTickets(activeFilters)
      setTickets(data)
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load tickets.'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadTickets(filters)
  }, [filters, loadTickets])

  const handleStatusChange = async (id: number, status: TicketStatus) => {
    setUpdatingId(id)
    setFeedback(null)
    try {
      const updated = await updateTicket(id, { status })
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === id ? { ...ticket, status: updated.status } : ticket,
        ),
      )
      setFeedback({
        type: 'success',
        message: `Ticket #${id} status updated to ${TICKET_STATUS_LABELS[updated.status]}.`,
      })
    } catch (err) {
      setFeedback({
        type: 'error',
        message: getApiErrorMessage(err, 'Failed to update ticket status.'),
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const renderContent = () => {
    if (loading) {
      return <p className="state-message">Loading tickets…</p>
    }

    if (error) {
      return <p className="state-message state-message--error">{error}</p>
    }

    if (tickets.length === 0) {
      return (
        <p className="state-message">
          No tickets found. Try adjusting the filters or{' '}
          <Link to="/tickets/new">create a new ticket</Link>.
        </p>
      )
    }

    return (
      <div className="ticket-list-page__table-wrap">
        <TicketTable
          tickets={tickets}
          onStatusChange={handleStatusChange}
          updatingId={updatingId}
        />
      </div>
    )
  }

  return (
    <div className="ticket-list-page">
      <div className="ticket-list-page__header">
        <h1>Tickets</h1>
        <Link to="/tickets/new" className="btn btn--primary">
          New ticket
        </Link>
      </div>

      <div className="ticket-list-page__filters">
        <TicketFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({})}
        />
      </div>

      {feedback && (
        <div
          className={`feedback feedback--${feedback.type} ticket-list-page__feedback`}
          role="status"
        >
          {feedback.message}
        </div>
      )}

      {renderContent()}
    </div>
  )
}
