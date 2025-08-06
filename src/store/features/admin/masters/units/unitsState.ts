export interface Unit {
     id: number | null,
     code: string | null,
     name: string | null,
     created_by: number | null,
}

export interface UnitsState {
     units: Unit[] | null,
}