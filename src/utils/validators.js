export function isValidHttpUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function withTimeout(promise, timeoutMs) {
  let timeoutId;
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new RequestTimeoutError('Timeout')), timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timeoutId);
  }
}

export class RequestTimeoutError extends Error {
  constructor(message) {
    super(message);
    this.name = 'RequestTimeoutError';
  }
}

export function shouldRetryNavigation(error) {
  if (!error) return false;
  const msg = error.message ?? '';
  const isTimeout = error.name === 'TimeoutError' || msg.toLowerCase().includes('timeout');
  if (isTimeout) return false;
  return msg.includes('net::ERR_CONNECTION_RESET') ||
         msg.includes('net::ERR_ABORTED') ||
         msg.includes('Navigation failed') ||
         msg.includes('ERR_NAME_NOT_RESOLVED');
}

export function isTimeoutError(error) {
  if (!error) return false;
  if (error instanceof RequestTimeoutError) return true;
  if (error.name === 'TimeoutError' || error.name === 'Timeout') return true;
  const msg = String(error.message ?? '').toLowerCase();
  return msg.includes('timeout') ||
         (msg.includes('exceeded') && (msg.includes('ms') || msg.includes('millisecond'))) ||
         error.message?.includes('net::ERR_TIMED_OUT') ||
         error.message?.includes('net::ERR_CONNECTION_TIMED_OUT');
}
