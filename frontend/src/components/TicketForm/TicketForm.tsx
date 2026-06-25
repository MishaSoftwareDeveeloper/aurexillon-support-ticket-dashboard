import './TicketForm.scss'
import { useState, type FormEvent } from 'react'
import {
  TICKET_PRIORITY_LABELS,
  TICKET_PRIORITY_OPTIONS,
  type TicketPriority,
} from '../../types/enums'
import type { CreateTicketRequest } from '../../types/ticket'

interface TicketFormProps {
  onSubmit: (request: CreateTicketRequest) => void
  submitting?: boolean
}

interface FormState {
  title: string
  description: string
  customerName: string
  customerEmail: string
  priority: TicketPriority
}

type FieldErrors = Partial<Record<keyof FormState, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const INITIAL_STATE: FormState = {
  title: '',
  description: '',
  customerName: '',
  customerEmail: '',
  priority: 'medium',
}

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.title.trim()) {
    errors.title = 'Title is required.'
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.'
  }

  if (!values.customerName.trim()) {
    errors.customerName = 'Customer name is required.'
  }

  if (!values.customerEmail.trim()) {
    errors.customerEmail = 'Customer email is required.'
  } else if (!EMAIL_PATTERN.test(values.customerEmail.trim())) {
    errors.customerEmail = 'Enter a valid email address.'
  }

  return errors
}

export function TicketForm({ onSubmit, submitting = false }: TicketFormProps) {
  const [values, setValues] = useState<FormState>(INITIAL_STATE)
  const [errors, setErrors] = useState<FieldErrors>({})

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      customerName: values.customerName.trim(),
      customerEmail: values.customerEmail.trim(),
      priority: values.priority,
    })
  }

  return (
    <form className="ticket-form" onSubmit={handleSubmit} noValidate>
      <div className="ticket-form__field">
        <label className="ticket-form__label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          className="ticket-form__input"
          type="text"
          value={values.title}
          maxLength={200}
          aria-invalid={Boolean(errors.title)}
          onChange={(event) => updateField('title', event.target.value)}
        />
        {errors.title && (
          <span className="ticket-form__error">{errors.title}</span>
        )}
      </div>

      <div className="ticket-form__field">
        <label className="ticket-form__label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          className="ticket-form__textarea"
          rows={5}
          value={values.description}
          maxLength={2000}
          aria-invalid={Boolean(errors.description)}
          onChange={(event) => updateField('description', event.target.value)}
        />
        {errors.description && (
          <span className="ticket-form__error">{errors.description}</span>
        )}
      </div>

      <div className="ticket-form__field">
        <label className="ticket-form__label" htmlFor="customerName">
          Customer name
        </label>
        <input
          id="customerName"
          className="ticket-form__input"
          type="text"
          value={values.customerName}
          maxLength={100}
          aria-invalid={Boolean(errors.customerName)}
          onChange={(event) => updateField('customerName', event.target.value)}
        />
        {errors.customerName && (
          <span className="ticket-form__error">{errors.customerName}</span>
        )}
      </div>

      <div className="ticket-form__field">
        <label className="ticket-form__label" htmlFor="customerEmail">
          Customer email
        </label>
        <input
          id="customerEmail"
          className="ticket-form__input"
          type="email"
          value={values.customerEmail}
          maxLength={200}
          aria-invalid={Boolean(errors.customerEmail)}
          onChange={(event) => updateField('customerEmail', event.target.value)}
        />
        {errors.customerEmail && (
          <span className="ticket-form__error">{errors.customerEmail}</span>
        )}
      </div>

      <div className="ticket-form__field">
        <label className="ticket-form__label" htmlFor="priority">
          Priority
        </label>
        <select
          id="priority"
          className="ticket-form__select"
          value={values.priority}
          onChange={(event) =>
            updateField('priority', event.target.value as TicketPriority)
          }
        >
          {TICKET_PRIORITY_OPTIONS.map((priority) => (
            <option key={priority} value={priority}>
              {TICKET_PRIORITY_LABELS[priority]}
            </option>
          ))}
        </select>
      </div>

      <div className="ticket-form__actions">
        <button
          type="submit"
          className="btn btn--primary"
          disabled={submitting}
        >
          {submitting ? 'Creating…' : 'Create ticket'}
        </button>
      </div>
    </form>
  )
}
