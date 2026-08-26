import { QueryProvider } from './providers/QueryProvider'
import { AppRouter } from './router/AppRouter'
import { GlobalStyles } from './styles/GlobalStyles'

function App() {
  return (
    <QueryProvider>
      <GlobalStyles />
      <AppRouter />
    </QueryProvider>
  )
}

export default App
