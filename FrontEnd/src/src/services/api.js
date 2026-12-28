const BASE_URL = import.meta.env.VITE_API_URL ?? ''

export async function api(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) throw new Error(`Erro ${res.status}`)
  return res.status === 204 ? null : res.json()
}
