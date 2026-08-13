export type MenuItem = {
  id: string
  name: string
  category: string
  description: string
  price: number
  popular: boolean
  available: boolean
  tags: string[]
}

export type MenuData = {
  updatedAt: string
  categories: string[]
  items: MenuItem[]
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || 'İstek başarısız.')
  }
  return data as T
}

export const api = {
  getPublicMenu: () => request<MenuData>('/api/menu'),
  getSession: () => request<{ authenticated: boolean }>('/api/session'),
  login: (password: string) =>
    request<{ ok: boolean }>('/api/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),
  logout: () =>
    request<{ ok: boolean }>('/api/logout', {
      method: 'POST',
      body: '{}',
    }),
  getAdminMenu: () => request<MenuData>('/api/admin-menu'),
  createItem: (item: Partial<Omit<MenuItem, 'tags'>> & { tags?: string | string[] }) =>
    request<{ item: MenuItem; menu: MenuData }>('/api/item', {
      method: 'POST',
      body: JSON.stringify(item),
    }),
  updateItem: (
    id: string,
    item: Partial<Omit<MenuItem, 'tags'>> & { tags?: string | string[] },
  ) =>
    request<{ item: MenuItem; menu: MenuData }>('/api/item', {
      method: 'PUT',
      body: JSON.stringify({ ...item, id }),
    }),
  deleteItem: (id: string) =>
    request<{ ok: boolean; menu: MenuData }>('/api/item', {
      method: 'DELETE',
      body: JSON.stringify({ id }),
    }),
}

export function formatPrice(price: number) {
  if (!price || price <= 0) return 'Fiyat sorunuz'
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(price)
}
