export type ValidationErrors = Record<string, string[]>

export interface ApiError {
  type?: string
  title?: string
  status?: number
  detail?: string
  errors?: ValidationErrors
}
