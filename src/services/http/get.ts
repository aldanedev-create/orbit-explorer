export type HttpErrorKind =
  | 'network'
  | 'http'
  | 'parse'
  | 'timeout'
  | 'aborted'

export class HttpError extends Error {
  readonly kind: HttpErrorKind
  readonly status?: number

  constructor(message: string, kind: HttpErrorKind, status?: number) {
    super(message)
    this.name = 'HttpError'
    this.kind = kind
    this.status = status
  }
}

export interface HttpGetOptions {
  timeoutMs?: number
  signal?: AbortSignal
}

const DEFAULT_TIMEOUT_MS = 10000

export async function httpGet<T>(
  url: string,
  options: HttpGetOptions = {},
): Promise<T> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  if (options.signal) {
    if (options.signal.aborted) {
      controller.abort()
    } else {
      options.signal.addEventListener('abort', () => controller.abort(), {
        once: true,
      })
    }
  }

  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) {
      throw new HttpError(`HTTP ${response.status}`, 'http', response.status)
    }
    try {
      return (await response.json()) as T
    } catch {
      throw new HttpError('Failed to parse JSON', 'parse')
    }
  } catch (err) {
    if (err instanceof HttpError) throw err
    if (err instanceof DOMException && err.name === 'AbortError') {
      const timedOut = !options.signal?.aborted
      throw new HttpError(
        timedOut ? 'Request timed out' : 'Request aborted',
        timedOut ? 'timeout' : 'aborted',
      )
    }
    throw new HttpError(
      err instanceof Error ? err.message : 'Network error',
      'network',
    )
  } finally {
    clearTimeout(timer)
  }
}
