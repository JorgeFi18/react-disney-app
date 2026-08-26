import axios from 'axios'
import type { CharactersResponse } from '../types/character'

const API_BASE_URL = 'https://api.disneyapi.dev'

export const disneyApi = axios.create({
  baseURL: API_BASE_URL,
})

export async function fetchCharacters(
  page = 1,
  pageSize = 20,
): Promise<CharactersResponse> {
  const { data } = await disneyApi.get<CharactersResponse>('/character', {
    params: { page, pageSize },
  })
  return data
}
