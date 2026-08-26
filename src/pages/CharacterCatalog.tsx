import { CharacterCard } from '../components/CharacterCard'
import { useCharacters } from '../hooks/useCharacters'
import { Grid, Message, Page, Title } from './CharacterCatalog.styles'

export function CharacterCatalog() {
  const { data, isLoading, isError } = useCharacters()

  if (isLoading) {
    return (
      <Page>
        <Title>Disney Characters</Title>
        <Message>Loading characters...</Message>
      </Page>
    )
  }

  if (isError) {
    return (
      <Page>
        <Title>Disney Characters</Title>
        <Message>Failed to load characters. Please try again.</Message>
      </Page>
    )
  }

  return (
    <Page>
      <Title>Disney Characters</Title>
      <Grid>
        {data?.data.map((character) => (
          <CharacterCard key={character._id} character={character} />
        ))}
      </Grid>
    </Page>
  )
}
