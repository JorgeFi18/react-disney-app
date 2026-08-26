import { useQuery } from '@tanstack/react-query'
import { fetchCharacters } from '../api/disneyApi'
import { characterKeys } from '../api/characterKeys'
import { useCharacterStore } from '../store/useCharacterStore'

export function useCharacters() {
  const page = useCharacterStore((state) => state.page)
  const pageSize = useCharacterStore((state) => state.pageSize)

  return useQuery({
    queryKey: characterKeys.list(page, pageSize),
    queryFn: () => fetchCharacters(page, pageSize),
  })
}
