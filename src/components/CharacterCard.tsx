import type { Character } from '../types/character'
import { Card, Image, ImageWrapper, Name } from './CharacterCard.styles'

interface CharacterCardProps {
  character: Character
}

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Card>
      <ImageWrapper>
        <Image src={character.imageUrl} alt={character.name} loading="lazy" />
      </ImageWrapper>
      <Name>{character.name}</Name>
    </Card>
  )
}
