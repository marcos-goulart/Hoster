export type LogLevel = 'info' | 'warn' | 'error'

export interface LogContext {
  scope?: string
  status?: number
  url?: string
  method?: string
  [key: string]: unknown
}

const isTestEnvironment = (): boolean => {
  return import.meta.env.MODE === 'test'
}

function reportToMonitoring(_error: unknown, _context?: LogContext): void {
  // Ponto de integração preparado para Sentry ou serviço de APM em produção
  // ex: Sentry.captureException(_error, { extra: _context })
}

export const logger = {
  info(message: string, context?: LogContext): void {
    if (isTestEnvironment()) return
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info(`[INFO] ${message}`, context ?? '')
    }
  },

  warn(message: string, context?: LogContext): void {
    if (isTestEnvironment()) return
    console.warn(`[WARN] ${message}`, context ?? '')
  },

  error(message: string, error?: unknown, context?: LogContext): void {
    reportToMonitoring(error ?? new Error(message), context)

    if (isTestEnvironment()) return
    console.error(`[ERROR] ${message}`, {
      error,
      ...(context ?? {}),
    })
  },
}
