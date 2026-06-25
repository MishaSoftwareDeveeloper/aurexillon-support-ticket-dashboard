import './CreateTicketPage.scss'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { TicketForm } from '../../components/TicketForm'
import { createTicket } from '../../api/ticketApi'
import { getApiErrorMessage } from '../../api/apiClient'
import type { CreateTicketRequest } from '../../types/ticket'

export function CreateTicketPage() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (request: CreateTicketRequest) => {
    setSubmitting(true)
    setError(null)
    try {
      const created = await createTicket(request)
      navigate(`/tickets/${created.id}`, {
        state: { created: true },
      })
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to create ticket.'))
      setSubmitting(false)
    }
  }

  return (
    <div className="create-ticket-page">
      <div className="create-ticket-page__top">
        <Link to="/" className="create-ticket-page__back">
          ← Back to tickets
        </Link>
        <h1>Create ticket</h1>
      </div>

      {error && (
        <div
          className="feedback feedback--error create-ticket-page__feedback"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="create-ticket-page__card">
        <TicketForm onSubmit={handleSubmit} submitting={submitting} />
      </div>
    </div>
  )
}
