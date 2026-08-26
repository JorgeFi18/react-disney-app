import { create } from 'zustand'

interface CharacterStore {
  page: number
  pageSize: number
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
}

export const useCharacterStore = create<CharacterStore>((set) => ({
  page: 1,
  pageSize: 20,
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize }),
}))
