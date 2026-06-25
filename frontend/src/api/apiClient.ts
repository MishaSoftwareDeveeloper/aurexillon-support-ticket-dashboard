import axios, { AxiosError } from 'axios'
import type { ApiError } from '../types/api'

const DEFAULT_API_URL = 'http://localhost:5000'

const baseURL = import.meta.env.VITE_API_URL ?? DEFAULT_API_URL

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

/**
 * Extracts a user-friendly message from an Axios error, preferring
 * ProblemDetails field errors / title returned by the backend.
 */
export function getApiErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiError>
    const data = axiosError.response?.data

    if (data?.errors) {
      const messages = Object.values(data.errors).flat()
      if (messages.length > 0) {
        return messages.join(' ')
      }
    }

    if (data?.detail) {
      return data.detail
    }

    if (data?.title) {
      return data.title
    }

    if (axiosError.message) {
      return axiosError.message
    }
  }

  return fallback
}
