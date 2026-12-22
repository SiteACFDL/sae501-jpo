export async function api(url, options = {}) {
  const config = {
    method: options.method || 'GET',
    credentials: 'include',
    headers: {}
  }

  if (options.body !== undefined) {
    config.headers['Content-Type'] = 'application/json'
    config.body = JSON.stringify(options.body)
  }

  const res = await fetch('/api' + url, config)

  if (res.status === 204) {
    return null
  }

  const data = await res.json().catch(() => null)

  if (!res.ok) {
    throw new Error(data?.message || 'Une erreur est survenue (' + res.status + ')')
  }
  return data
}
