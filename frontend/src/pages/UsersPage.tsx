import { useEffect, useState, type FormEvent } from 'react'
import { request } from '../lib/api'
import type { Profile, User } from '../types'

export function UsersPage() {
    const [items, setItems] = useState<User[]>([])
    const [profiles, setProfiles] = useState<Profile[]>([])

    const [editingId, setEditingId] = useState<string | null>(null)
    const [form, setForm] = useState({
        email: '',
        name: '',
        password: '',
        profileId: '',
    })

    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    async function load() {
        setError('')
        try {
            const [users, profileList] = await Promise.all([
                request<User[]>('/users'),
                request<Profile[]>('/profiles'),
            ])

            setItems(users)
            setProfiles(profileList)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao carregar usuários.')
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
                const payload: Partial<typeof form> = {
                    email: form.email,
                    name: form.name,
                    profileId: form.profileId,
                }

                if (form.password.trim()) {
                    payload.password = form.password
                }

                await request(`/users/${editingId}`, {
                    method: 'PATCH',
                    body: JSON.stringify(payload),
                })

                setMessage('Usuário atualizado com sucesso.')
            } else {
                await request('/users', {
                    method: 'POST',
                    body: JSON.stringify(form),
                })

                setMessage('Usuário criado com sucesso.')
            }

            setEditingId(null)
            setForm({
                email: '',
                name: '',
                password: '',
                profileId: '',
            })
            await load()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao salvar usuário.')
        }
    }

    async function remove(id: string) {
        setError('')
        setMessage('')
        try {
            await request(`/users/${id}`, { method: 'DELETE' })
            await load()
            setMessage('Usuário removido com sucesso.')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao remover usuário.')
        }
    }

    return (
        <section className="card">
            <h2>Usuários</h2>

            <form className="form-grid" onSubmit={submit}>
                <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                    required
                />

                <input
                    placeholder="Nome completo"
                    value={form.name}
                    onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                    required
                />

                <input
                    type="password"
                    placeholder={editingId ? 'Nova senha (opcional)' : 'Senha'}
                    value={form.password}
                    onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                    required={!editingId}
                />

                <select
                    value={form.profileId}
                    onChange={(event) => setForm((prev) => ({ ...prev, profileId: event.target.value }))}
                    required
                >
                    <option value="">Selecione o perfil</option>
                    {profiles.map((profile) => (
                        <option key={profile.id} value={profile.id}>
                            {profile.name}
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
                                setForm({ email: '', name: '', password: '', profileId: '' })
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
                            <th>Email</th>
                            <th>Perfil</th>
                            <th>ID</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.profile?.name ?? item.profileId}</td>
                                <td className="mono">{item.id}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="secondary"
                                        onClick={() => {
                                            setEditingId(item.id)
                                            setForm({
                                                email: item.email,
                                                name: item.name,
                                                password: '',
                                                profileId: item.profileId,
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
