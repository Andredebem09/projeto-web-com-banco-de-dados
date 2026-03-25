export type Profile = {
    id: string
    name: string
    createdAt: string
    updatedAt: string
}

export type User = {
    id: string
    email: string
    name: string
    profileId: string
    profile?: Profile
    address?: Address | null
    createdAt: string
    updatedAt: string
}

export type Address = {
    id: string
    street: string
    number: number
    city: string
    state: string
    zipCode: string
    userId: string
    user?: {
        id: string
        email: string
        name: string
        profileId: string
        createdAt: string
        updatedAt: string
    }
    createdAt: string
    updatedAt: string
}
