import { Provider } from './provider'
import { AppRouter } from './router'

export function App() {
  return (
    <Provider>
      <AppRouter />
    </Provider>
  )
}
