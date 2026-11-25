const KEY = 'one8-orders'

export function rememberOrder(code: string) {
  try {
    const list = recentOrders()
    localStorage.setItem(KEY, JSON.stringify([code, ...list.filter((c) => c !== code)].slice(0, 10)))
  } catch {}
}

export function recentOrders(): Array<string> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}
