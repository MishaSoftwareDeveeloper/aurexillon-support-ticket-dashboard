import './TicketDetailPage.scss'
import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { StatusBadge } from '../../components/StatusBadge'
import { StatusSelect } from '../../components/StatusSelect'
import { getTicket, updateTicket } from '../../api/ticketApi'
import { getApiErrorMessage } from '../../api/apiClient'
import { TICKET_STATUS_LABELS, type TicketStatus } from '../../types/enums'
import type { TicketDetail } from '../../types/ticket'

interface Feedback {
  type: 'success' | 'error'
  message: string
}

interface LocationState {
  created?: boolean
}

function formatDateTime(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }
  return date.toLocaleString()
}

export function TicketDetailPage() {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const ticketId = Number(id)

  const [ticket, setTicket] = useState<TicketDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [updating, setUpdating] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const loadTicket = useCallback(async () => {
    if (!Number.isInteger(ticketId) || ticketId <= 0) {
      setError('Invalid ticket id.')
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)
    try {
      const data = await getTicket(ticketId)
      setTicket(data)
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load ticket.'))
    } finally {
      setLoading(false)
    }
  }, [ticketId])

  useEffect(() => {
    void loadTicket()
  }, [loadTicket])

  useEffect(() => {
    const state = location.state as LocationState | null
    if (state?.created) {
      setFeedback({ type: 'success', message: 'Ticket created successfully.' })
    }
  }, [location.state])

  const handleStatusChange = async (status: TicketStatus) => {
    if (!ticket) {
      return
    }

    setUpdating(true)
    setFeedback(null)
    try {
      const updated = await updateTicket(ticket.id, { status })
      setTicket(updated)
      setFeedback({
        type: 'success',
        message: `Status updated to ${TICKET_STATUS_LABELS[updated.status]}.`,
      })
    } catch (err) {
      setFeedback({
        type: 'error',
        message: getApiErrorMessage(err, 'Failed to update ticket status.'),
      })
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="ticket-detail-page">
      <Link to="/" className="ticket-detail-page__back">
        ← Back to tickets
      </Link>

      {loading && <p className="state-message">Loading ticket…</p>}

      {!loading && error && (
        <p className="state-message state-message--error">{error}</p>
      )}

      {!loading && !error && ticket && (
        <>
          <div className="ticket-detail-page__header">
            <h1>{ticket.title}</h1>
            <div className="ticket-detail-page__badges">
              <StatusBadge kind="status" value={ticket.status} />
              <StatusBadge kind="priority" value={ticket.priority} />
            </div>
          </div>

          {feedback && (
            <div
              className={`feedback feedback--${feedback.type}`}
              role="status"
            >
              {feedback.message}
            </div>
          )}

          <div className="ticket-detail-page__card">
            <section className="ticket-detail-page__section">
              <h2 className="ticket-detail-page__section-title">Description</h2>
              <p className="ticket-detail-page__description">
                {ticket.description}
              </p>
            </section>

            <dl className="ticket-detail-page__meta">
              <div className="ticket-detail-page__meta-item">
                <dt>Customer name</dt>
                <dd>{ticket.customerName}</dd>
              </div>
              <div className="ticket-detail-page__meta-item">
                <dt>Customer email</dt>
                <dd>
                  <a href={`mailto:${ticket.customerEmail}`}>
                    {ticket.customerEmail}
                  </a>
                </dd>
              </div>
              <div className="ticket-detail-page__meta-item">
                <dt>Created</dt>
                <dd>{formatDateTime(ticket.createdAt)}</dd>
              </div>
              <div className="ticket-detail-page__meta-item">
                <dt>Last updated</dt>
                <dd>{formatDateTime(ticket.updatedAt)}</dd>
              </div>
            </dl>

            <section className="ticket-detail-page__status-control">
              <label
                className="ticket-detail-page__status-label"
                htmlFor="detail-status"
              >
                Update status
              </label>
              <StatusSelect
                id="detail-status"
                value={ticket.status}
                disabled={updating}
                ariaLabel="Update ticket status"
                onChange={handleStatusChange}
              />
            </section>
          </div>
        </>
      )}
    </div>
  )
}
