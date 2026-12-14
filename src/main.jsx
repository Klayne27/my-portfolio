import { startTransition, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import { ThemeProvider } from './context/ThemeProvider.jsx'
import App from './App.jsx'

const root = createRoot(document.getElementById('root'))

// As a transition, React draws the first page in short steps, so a slow phone can react to a tap in between.
startTransition(() =>
  root.render(
    <StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </StrictMode>,
  ),
)
