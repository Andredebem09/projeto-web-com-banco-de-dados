import { useEffect, useState, type FormEvent } from 'react'
import { request } from '../lib/api'
import type { Profile } from '../types'

export function ProfilesPage() {
    const [items, setItems] = useState<Profile[]>([])
    const [name, setName] = useState('')
    const [editingId, setEditingId] = useState<string | null>(null)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    async function load() {
        setError('')
        try {
            setItems(await request<Profile[]>('/profiles'))
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao carregar perfis.')
        }
    }

    useEffect(() => {
        void load()
    }, [])

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError('')
        setMessage('')

        try {
            if (editingId) {
                await request(`/profiles/${editingId}`, {
                    method: 'PATCH',
                    body: JSON.stringify({ name }),
                })
                setMessage('Perfil atualizado com sucesso.')
            } else {
                await request('/profiles', {
                    method: 'POST',
                    body: JSON.stringify({ name }),
                })
                setMessage('Perfil criado com sucesso.')
            }

            setName('')
            setEditingId(null)
            await load()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao salvar perfil.')
        }
    }

    async function remove(id: string) {
        setError('')
        setMessage('')
        try {
            await request(`/profiles/${id}`, { method: 'DELETE' })
            await load()
            setMessage('Perfil removido com sucesso.')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao remover perfil.')
        }
    }

    return (
        <section className="card">
            <h2>Perfis</h2>

            <form className="form-grid" onSubmit={submit}>
                <input
                    placeholder="Nome do perfil (ex: ADMIN, USER)"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />

                <div className="actions">
                    <button type="submit">{editingId ? 'Atualizar' : 'Criar'}</button>
                    {editingId ? (
                        <button
                            type="button"
                            className="secondary"
                            onClick={() => {
                                setEditingId(null)
                                setName('')
                            }}
                        >
                            Cancelar
                        </button>
                    ) : null}
                </div>
            </form>

            {message ? <p className="success">{message}</p> : null}
            {error ? <p className="error">{error}</p> : null}

            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>ID</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td className="mono">{item.id}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="secondary"
                                        onClick={() => {
                                            setEditingId(item.id)
                                            setName(item.name)
                                        }}
                                    >
                                        Editar
                                    </button>
                                    <button type="button" className="danger" onClick={() => void remove(item.id)}>
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
