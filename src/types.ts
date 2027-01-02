export type Role = 'primary' | 'secondary' | 'accent' | 'background' | 'text'

export interface Color {
    id: string
    role: Role
    label: string
    hex: string
}

export interface Palette {
    id: string
    title: string
    colors: Color[]
    createdAt: number
}

