import type { RouteObject } from 'react-router-dom'
import { CharacterCatalog } from '../pages/CharacterCatalog'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <CharacterCatalog />,
  },
]
