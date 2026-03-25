import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { request } from '../lib/api'
import type { Address, User } from '../types'

export function AddressesPage() {
    const [items, setItems] = useState<Address[]>([])
    const [users, setUsers] = useState<User[]>([])

    const [editingId, setEditingId] = useState<string | null>(null)
    const [form, setForm] = useState({
        street: '',
        number: '1',
        city: '',
        state: '',
        zipCode: '',
        userId: '',
    })

    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const usersWithoutAddress = useMemo(() => {
        const usedUserIds = new Set(items.map((item) => item.userId))
        return users.filter((user) => !usedUserIds.has(user.id))
    }, [items, users])

    async function load() {
        setError('')
        try {
            const [addresses, userList] = await Promise.all([
                request<Address[]>('/addresses'),
                request<User[]>('/users'),
            ])

            setItems(addresses)
            setUsers(userList)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao carregar endereços.')
        }
    }

    useEffect(() => {
        void load()
    }, [])

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError('')
        setMessage('')

        const payload = {
            ...form,
            number: Number(form.number),
        }

        try {
            if (editingId) {
                await request(`/addresses/${editingId}`, {
                    method: 'PATCH',
                    body: JSON.stringify(payload),
                })
                setMessage('Endereço atualizado com sucesso.')
            } else {
                await request('/addresses', {
                    method: 'POST',
                    body: JSON.stringify(payload),
                })
                setMessage('Endereço criado com sucesso.')
            }

            setEditingId(null)
            setForm({
                street: '',
                number: '1',
                city: '',
                state: '',
                zipCode: '',
                userId: '',
            })
            await load()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao salvar endereço.')
        }
    }

    async function remove(id: string) {
        setError('')
        setMessage('')
        try {
            await request(`/addresses/${id}`, { method: 'DELETE' })
            await load()
            setMessage('Endereço removido com sucesso.')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao remover endereço.')
        }
    }

    return (
        <section className="card">
            <h2>Endereços</h2>

            <form className="form-grid" onSubmit={submit}>
                <input
                    placeholder="Rua / Avenida"
                    value={form.street}
                    onChange={(event) => setForm((prev) => ({ ...prev, street: event.target.value }))}
                    required
                />

                <input
                    type="number"
                    min={1}
                    placeholder="Número"
                    value={form.number}
                    onChange={(event) => setForm((prev) => ({ ...prev, number: event.target.value }))}
                    required
                />

                <input
                    placeholder="Cidade"
                    value={form.city}
                    onChange={(event) => setForm((prev) => ({ ...prev, city: event.target.value }))}
                    required
                />

                <input
                    placeholder="Estado"
                    maxLength={2}
                    value={form.state}
                    onChange={(event) =>
                        setForm((prev) => ({ ...prev, state: event.target.value.toUpperCase() }))
                    }
                    required
                />

                <input
                    placeholder="CEP"
                    value={form.zipCode}
                    onChange={(event) => setForm((prev) => ({ ...prev, zipCode: event.target.value }))}
                    required
                />

                <select
                    value={form.userId}
                    onChange={(event) => setForm((prev) => ({ ...prev, userId: event.target.value }))}
                    required
                >
                    <option value="">Selecione o usuário</option>
                    {(editingId ? users : usersWithoutAddress).map((user) => (
                        <option key={user.id} value={user.id}>
                            {user.name} ({user.email})
                        </option>
                    ))}
                </select>

                <div className="actions">
                    <button type="submit">{editingId ? 'Atualizar' : 'Criar'}</button>
                    {editingId ? (
                        <button
                            type="button"
                            className="secondary"
                            onClick={() => {
                                setEditingId(null)
                                setForm({
                                    street: '',
                                    number: '1',
                                    city: '',
                                    state: '',
                                    zipCode: '',
                                    userId: '',
                                })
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
                            <th>Endereço</th>
                            <th>Usuário</th>
                            <th>ID</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    {item.street}, {item.number} - {item.city}/{item.state} - {item.zipCode}
                                </td>
                                <td>{item.user?.name ?? users.find((user) => user.id === item.userId)?.name ?? item.userId}</td>
                                <td className="mono">{item.id}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="secondary"
                                        onClick={() => {
                                            setEditingId(item.id)
                                            setForm({
                                                street: item.street,
                                                number: String(item.number),
                                                city: item.city,
                                                state: item.state,
                                                zipCode: item.zipCode,
                                                userId: item.userId,
                                            })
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
