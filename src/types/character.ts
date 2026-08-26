export interface Character {
  _id: number
  name: string
  imageUrl: string
  url: string
  films: string[]
  shortFilms: string[]
  tvShows: string[]
  videoGames: string[]
  parkAttractions: string[]
  allies: string[]
  enemies: string[]
}

export interface CharactersResponse {
  info: {
    count: number
    totalPages: number
    previousPage: string | null
    nextPage: string | null
  }
  data: Character[]
}
