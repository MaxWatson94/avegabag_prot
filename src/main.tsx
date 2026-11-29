import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { App } from './app/App'
import { DemoStoreProvider } from './app/DemoStore'
import './shared/styles/tokens.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter><DemoStoreProvider><App /></DemoStoreProvider></HashRouter>
  </StrictMode>,
)
