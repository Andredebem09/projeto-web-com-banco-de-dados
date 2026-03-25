const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export { API_URL }

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${API_URL}${path}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(init?.headers ?? {}),
        },
        ...init,
    })

    if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Erro na API')
    }

    if (response.status === 204) {
        return undefined as T
    }

    const contentType = response.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) {
        return undefined as T
    }

    return (await response.json()) as T
}
